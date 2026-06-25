"use client";

import * as React from "react";
import { sfx } from "@/lib/sound";
import { clamp } from "@/lib/utils";

export interface GameResult {
  success: boolean;
  /** ms away from a perfect catch (0 = bullseye). */
  precisionMs: number;
  score: number;
  rating: "Perfect!" | "Great!" | "Nice!" | "So close!" | "Missed!";
}

interface FrisbeeGameProps {
  onResult: (r: GameResult) => void;
  hue?: number;
  build?: string;
}

const W = 360;
const H = 240;
const GROUND = 200;
const DOG_X = 64;
const CATCH_X = 104; // sweet-spot centre (the dog's mouth)
const WINDOW = 40; // px radius of the catch window
const SPEED = 150; // px / second (frisbee travels right → left)
const START_X = W + 24;

type Phase = "countdown" | "throw" | "done";

export function FrisbeeGame({ onResult, hue = 35 }: FrisbeeGameProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const [hint, setHint] = React.useState("Get ready…");
  const [inWindow, setInWindow] = React.useState(false);

  // mutable game state (kept in a ref so the RAF loop never triggers renders)
  const g = React.useRef({
    phase: "countdown" as Phase,
    t0: 0,
    last: 0,
    countdown: 3,
    frisbeeX: START_X,
    progress: 0,
    committed: false,
    mouthOpen: 0,
    dogHop: 0,
    raf: 0,
    finished: false,
  });

  const finish = React.useCallback(
    (result: GameResult) => {
      if (g.current.finished) return;
      g.current.finished = true;
      g.current.phase = "done";
      setHint(result.rating);
      if (result.success) sfx.play("catch");
      else sfx.play("miss");
      // brief beat so the catch/whiff animation reads before the modal swaps
      window.setTimeout(() => onResult(result), 650);
    },
    [onResult]
  );

  const commit = React.useCallback(() => {
    const s = g.current;
    if (s.phase !== "throw" || s.committed || s.finished) return;
    s.committed = true;
    const dx = s.frisbeeX - CATCH_X;
    const absdx = Math.abs(dx);
    if (absdx <= WINDOW) {
      s.mouthOpen = 1;
      s.dogHop = 1;
      const precisionMs = (absdx / SPEED) * 1000;
      const score = Math.round(clamp(60 + 40 * (1 - absdx / WINDOW), 60, 100));
      const rating: GameResult["rating"] =
        absdx < 6 ? "Perfect!" : absdx < 18 ? "Great!" : "Nice!";
      finish({ success: true, precisionMs, score, rating });
    } else {
      finish({
        success: false,
        precisionMs: (absdx / SPEED) * 1000,
        score: 0,
        rating: "Missed!",
      });
    }
  }, [finish]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const step = (now: number) => {
      const s = g.current;
      if (!s.t0) {
        s.t0 = now;
        s.last = now;
      }
      const dt = Math.min((now - s.last) / 1000, 0.05);
      s.last = now;
      const elapsed = (now - s.t0) / 1000;

      if (s.phase === "countdown") {
        const c = 3 - Math.floor(elapsed);
        s.countdown = c;
        if (c <= 0) {
          s.phase = "throw";
          s.t0 = now;
          setHint("Tap when the frisbee hits the ring!");
          sfx.play("scan");
        } else {
          setHint(`Get ready… ${c}`);
        }
      } else if (s.phase === "throw") {
        s.frisbeeX -= SPEED * dt;
        s.progress = clamp((START_X - s.frisbeeX) / (START_X - DOG_X), 0, 1);
        const within = Math.abs(s.frisbeeX - CATCH_X) <= WINDOW && !s.committed;
        setInWindow(within);
        // frisbee left the catch zone uncaught → miss
        if (!s.committed && s.frisbeeX < CATCH_X - WINDOW - 6) {
          finish({
            success: false,
            precisionMs: 999,
            score: 0,
            rating: "Missed!",
          });
        }
      }

      // ease animations
      s.mouthOpen = clamp(s.mouthOpen - dt * 1.2, 0, 1);
      s.dogHop = clamp(s.dogHop - dt * 1.6, 0, 1);

      draw(ctx, s, hue, reduced);

      if (s.phase !== "done" || s.dogHop > 0.01) {
        g.current.raf = requestAnimationFrame(step);
      }
    };

    const state = g.current;
    state.raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(state.raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // keyboard support
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        commit();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [commit]);

  return (
    <div className="w-full select-none">
      <div
        className="relative mx-auto w-full max-w-md cursor-pointer overflow-hidden rounded-toy border-3 border-outline shadow-toy"
        onPointerDown={(e) => {
          e.preventDefault();
          commit();
        }}
        role="button"
        tabIndex={0}
        aria-label="Tap to catch the frisbee"
      >
        <canvas
          ref={canvasRef}
          style={{ width: "100%", height: "auto", display: "block", touchAction: "none" }}
        />
        {/* hint pill */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-3 mx-auto w-fit rounded-full border-3 border-outline px-4 py-1 text-sm font-extrabold shadow-toy-sm transition-colors ${
            inWindow ? "animate-pulse bg-rarity-uncommon text-white" : "bg-cream text-ink"
          }`}
        >
          {inWindow ? "TAP NOW!" : hint}
        </div>
      </div>
      <p className="mt-2 text-center text-xs font-semibold text-ink/50">
        Tap / click the field or press Space to catch.
      </p>
    </div>
  );
}

/* ----------------------------- rendering ----------------------------- */
function draw(
  ctx: CanvasRenderingContext2D,
  s: {
    phase: Phase;
    countdown: number;
    frisbeeX: number;
    progress: number;
    committed: boolean;
    mouthOpen: number;
    dogHop: number;
  },
  hue: number,
  reduced: boolean
) {
  // sky
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#bfe0ff");
  sky.addColorStop(1, "#eaf6ff");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // clouds
  ctx.fillStyle = "#ffffffcc";
  cloud(ctx, 250, 46, 1);
  cloud(ctx, 120, 30, 0.7);

  // ground
  ctx.fillStyle = "#9bd17a";
  ctx.fillRect(0, GROUND, W, H - GROUND);
  ctx.fillStyle = "#86c267";
  for (let x = 0; x < W; x += 22) {
    ctx.beginPath();
    ctx.moveTo(x, GROUND);
    ctx.lineTo(x + 6, GROUND - 8);
    ctx.lineTo(x + 12, GROUND);
    ctx.fill();
  }
  // ground line
  ctx.strokeStyle = "#222";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, GROUND);
  ctx.lineTo(W, GROUND);
  ctx.stroke();

  // catch window ring
  const pulse = reduced ? 1 : 0.85 + Math.sin(Date.now() / 180) * 0.12;
  ctx.save();
  ctx.translate(CATCH_X, GROUND - 70);
  ctx.strokeStyle = "#E89F3D";
  ctx.lineWidth = 5;
  ctx.globalAlpha = 0.9;
  ctx.beginPath();
  ctx.arc(0, 0, WINDOW * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([4, 6]);
  ctx.strokeStyle = "#22222255";
  ctx.beginPath();
  ctx.arc(0, 0, WINDOW * pulse + 6, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // dog
  drawDog(ctx, hue, s.mouthOpen, s.dogHop);

  // frisbee
  if (s.phase === "throw" || (s.phase === "done" && !s.committed)) {
    const arc = Math.sin(s.progress * Math.PI) * 46;
    const fy = GROUND - 70 - arc;
    drawFrisbee(ctx, s.frisbeeX, fy, s.progress, reduced);
  }

  // countdown
  if (s.phase === "countdown" && s.countdown > 0) {
    ctx.save();
    ctx.fillStyle = "#222";
    ctx.font = "900 64px Fredoka, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.globalAlpha = 0.9;
    ctx.fillText(String(s.countdown), W / 2, H / 2 - 10);
    ctx.restore();
  }
}

function cloud(ctx: CanvasRenderingContext2D, x: number, y: number, sc: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sc, sc);
  ctx.beginPath();
  ctx.arc(0, 0, 16, 0, Math.PI * 2);
  ctx.arc(18, 4, 13, 0, Math.PI * 2);
  ctx.arc(-16, 5, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFrisbee(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  progress: number,
  reduced: boolean
) {
  ctx.save();
  ctx.translate(x, y);
  if (!reduced) ctx.rotate(progress * Math.PI * 8);
  ctx.scale(1, 0.5);
  ctx.fillStyle = "#5B8DEF";
  ctx.strokeStyle = "#222";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#3E6BD0";
  ctx.beginPath();
  ctx.arc(0, 0, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawDog(
  ctx: CanvasRenderingContext2D,
  hue: number,
  mouthOpen: number,
  hop: number
) {
  const body = `hsl(${hue} 58% 60%)`;
  const shade = `hsl(${hue} 52% 48%)`;
  const y = GROUND - hop * 22;

  ctx.save();
  ctx.translate(DOG_X, y);
  ctx.strokeStyle = "#222";
  ctx.lineWidth = 4;
  ctx.lineJoin = "round";

  // shadow
  ctx.save();
  ctx.translate(0, GROUND - y);
  ctx.fillStyle = "rgba(34,34,34,0.18)";
  ctx.beginPath();
  ctx.ellipse(0, -4, 26, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // body
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.ellipse(0, -26, 24, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // tail wag
  ctx.strokeStyle = shade;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(-20, -34);
  const wag = Math.sin(Date.now() / 90) * 8;
  ctx.quadraticCurveTo(-34, -44 + wag, -36, -52 + wag);
  ctx.stroke();
  ctx.strokeStyle = "#222";
  ctx.lineWidth = 4;

  // head
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(6, -54, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // ear
  ctx.fillStyle = shade;
  ctx.beginPath();
  ctx.ellipse(-6, -62, 7, 15, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // muzzle / mouth
  ctx.fillStyle = `hsl(${hue} 72% 86%)`;
  ctx.beginPath();
  ctx.ellipse(14, -48, 11, 9 + mouthOpen * 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // nose
  ctx.fillStyle = "#222";
  ctx.beginPath();
  ctx.arc(22, -52, 3.4, 0, Math.PI * 2);
  ctx.fill();

  // eye
  ctx.beginPath();
  ctx.arc(8, -58, 3, 0, Math.PI * 2);
  ctx.fill();

  // tongue when catching
  if (mouthOpen > 0.2) {
    ctx.fillStyle = "#E86A6A";
    ctx.beginPath();
    ctx.ellipse(16, -42 + mouthOpen * 3, 5, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}
