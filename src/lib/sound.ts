/**
 * Tiny WebAudio chiptune engine. Every sound is synthesized at runtime, so the
 * whole "game feel" layer ships with zero audio files. Sound is OFF by default
 * and never plays under prefers-reduced-motion.
 */
import { getSoundEnabled } from "./storage";

export type Sfx =
  | "hover"
  | "click"
  | "scan"
  | "reveal"
  | "catch"
  | "miss"
  | "unlock"
  | "daily"
  | "shiny";

type Note = { f: number; t: number; d: number; type?: OscillatorType; g?: number };

const PATTERNS: Record<Sfx, Note[]> = {
  hover: [{ f: 660, t: 0, d: 0.05, type: "triangle", g: 0.12 }],
  click: [
    { f: 520, t: 0, d: 0.05, type: "square", g: 0.16 },
    { f: 780, t: 0.04, d: 0.06, type: "square", g: 0.14 },
  ],
  scan: [
    { f: 440, t: 0, d: 0.5, type: "sawtooth", g: 0.07 },
    { f: 880, t: 0.25, d: 0.5, type: "sine", g: 0.06 },
  ],
  reveal: [
    { f: 523, t: 0, d: 0.1, type: "square" },
    { f: 659, t: 0.1, d: 0.1, type: "square" },
    { f: 784, t: 0.2, d: 0.16, type: "square" },
  ],
  catch: [
    { f: 784, t: 0, d: 0.08, type: "square" },
    { f: 1047, t: 0.08, d: 0.14, type: "square" },
  ],
  miss: [
    { f: 300, t: 0, d: 0.12, type: "sawtooth", g: 0.18 },
    { f: 180, t: 0.1, d: 0.2, type: "sawtooth", g: 0.16 },
  ],
  unlock: [
    { f: 523, t: 0, d: 0.1, type: "square" },
    { f: 659, t: 0.1, d: 0.1, type: "square" },
    { f: 784, t: 0.2, d: 0.1, type: "square" },
    { f: 1047, t: 0.3, d: 0.26, type: "square" },
  ],
  daily: [
    { f: 659, t: 0, d: 0.1, type: "triangle" },
    { f: 988, t: 0.1, d: 0.2, type: "triangle" },
  ],
  shiny: [
    { f: 1320, t: 0, d: 0.07, type: "sine" },
    { f: 1760, t: 0.07, d: 0.07, type: "sine" },
    { f: 2093, t: 0.14, d: 0.18, type: "sine" },
  ],
};

class SoundEngine {
  private ctx: AudioContext | null = null;

  private prefersReducedMotion() {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  }

  private ensure(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctor) return null;
      this.ctx = new Ctor();
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
    return this.ctx;
  }

  play(name: Sfx) {
    if (!getSoundEnabled() || this.prefersReducedMotion()) return;
    const ctx = this.ensure();
    if (!ctx) return;

    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.destination);

    for (const note of PATTERNS[name]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = note.type ?? "square";
      osc.frequency.setValueAtTime(note.f, now + note.t);
      const peak = note.g ?? 0.2;
      gain.gain.setValueAtTime(0.0001, now + note.t);
      gain.gain.exponentialRampToValueAtTime(peak, now + note.t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + note.t + note.d);
      osc.connect(gain);
      gain.connect(master);
      osc.start(now + note.t);
      osc.stop(now + note.t + note.d + 0.02);
    }
  }
}

export const sfx = new SoundEngine();
