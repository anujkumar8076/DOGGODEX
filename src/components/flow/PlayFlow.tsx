"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useMutation } from "@tanstack/react-query";
import { PawPrint, Sparkles, Wand2 } from "lucide-react";
import { Dropzone } from "@/components/upload/Dropzone";
import { ScanningOverlay } from "@/components/upload/ScanningOverlay";
import { PackReveal } from "@/components/card/PackReveal";
import { CardActions } from "@/components/card/CardActions";
import { GameModal } from "@/components/game/GameModal";
import { Button } from "@/components/ui/button";
import { FrisbeeIcon } from "@/components/brand/icons";
import type { GameResult } from "@/components/game/FrisbeeGame";
import { useKennel } from "@/hooks/useKennel";
import { useLeaderboard } from "@/hooks/useLeaderboard";
import { useSound } from "@/hooks/useSound";
import { newlyUnlocked } from "@/lib/achievements";
import type { DogCard, IdentifyResult } from "@/lib/types";
import { makeId } from "@/lib/utils";

type Stage = "upload" | "scanning" | "reveal";

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function PlayFlow() {
  const [image, setImage] = React.useState<string | null>(null);
  const [stage, setStage] = React.useState<Stage>("upload");
  const [collectible, setCollectible] = React.useState<DogCard | null>(null);
  const [revealed, setRevealed] = React.useState(false);
  const [gameOpen, setGameOpen] = React.useState(false);
  const [collected, setCollected] = React.useState(false);
  const [unlocks, setUnlocks] = React.useState<string[]>([]);

  const cardRef = React.useRef<HTMLDivElement | null>(null);
  const { cards, add } = useKennel();
  const cardsRef = React.useRef(cards);
  cardsRef.current = cards;
  const { submit } = useLeaderboard();
  const { play } = useSound();

  const identify = useMutation({
    mutationFn: async (dataUrl: string) => {
      const [res] = await Promise.all([
        fetch("/api/identify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: dataUrl }),
        }),
        delay(1500), // let the magical scan breathe
      ]);
      if (!res.ok) {
        const e = await res.json().catch(() => ({}));
        throw new Error(e.error || "Identification failed.");
      }
      return (await res.json()) as IdentifyResult;
    },
    onSuccess: (result, dataUrl) => {
      const card: DogCard = {
        ...result,
        id: makeId("dog"),
        image: dataUrl,
        collectedAt: new Date().toISOString(),
        source: "upload",
      };
      setCollectible(card);
      setRevealed(false);
      setStage("reveal");
    },
  });

  const start = () => {
    if (!image) return;
    play("scan");
    setStage("scanning");
    identify.mutate(image);
  };

  const reset = () => {
    setImage(null);
    setCollectible(null);
    setRevealed(false);
    setCollected(false);
    setUnlocks([]);
    setStage("upload");
    identify.reset();
  };

  const handleWin = (result: GameResult) => {
    if (!collectible || collected) return;
    const prev = cardsRef.current;
    const stored: DogCard = { ...collectible, catchMs: Math.round(result.precisionMs) };
    add(stored);
    submit({
      score: result.score,
      precisionMs: Math.round(result.precisionMs),
      breed: collectible.breed,
      at: new Date().toISOString(),
    });
    setUnlocks(newlyUnlocked(prev, [stored, ...prev]).map((a) => a.title));
    setCollected(true);
  };

  return (
    <div className="container max-w-3xl py-10 sm:py-14">
      {/* progress rail */}
      <Stepper stage={stage} />

      <div className="mt-8 grid place-items-center">
        <AnimatePresence mode="wait">
          {/* ---------------- UPLOAD ---------------- */}
          {stage === "upload" && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="flex w-full flex-col items-center gap-6"
            >
              <div className="text-center">
                <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
                  Upload your good boy
                </h1>
                <p className="mt-2 font-semibold text-ink/60">
                  We&apos;ll identify the breed and mint a one-of-a-kind card.
                </p>
              </div>

              <Dropzone value={image} onChange={setImage} />

              <Button size="xl" disabled={!image} onClick={start} className="mt-2">
                <Wand2 /> Identify breed
              </Button>
              {!image && (
                <p className="text-sm font-semibold text-ink/40">
                  Pick a photo to begin ✨
                </p>
              )}
            </motion.div>
          )}

          {/* ---------------- SCANNING ---------------- */}
          {stage === "scanning" && image && (
            <motion.div
              key="scanning"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="flex flex-col items-center gap-2"
            >
              {identify.isError ? (
                <div className="flex flex-col items-center gap-4 text-center">
                  <p className="text-5xl">😵‍💫</p>
                  <h2 className="font-display text-2xl font-extrabold">
                    The scanner sneezed
                  </h2>
                  <p className="max-w-xs font-semibold text-ink/60">
                    {(identify.error as Error)?.message ?? "Something went wrong."}
                  </p>
                  <div className="flex gap-2">
                    <Button variant="cream" onClick={reset}>
                      Start over
                    </Button>
                    <Button onClick={start}>Try again</Button>
                  </div>
                </div>
              ) : (
                <ScanningOverlay image={image} />
              )}
            </motion.div>
          )}

          {/* ---------------- REVEAL + GAME ---------------- */}
          {stage === "reveal" && collectible && (
            <motion.div
              key="reveal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex w-full flex-col items-center gap-6"
            >
              <PackReveal
                card={collectible}
                cardRef={cardRef}
                onRevealed={() => {
                  setRevealed(true);
                  play("reveal");
                }}
              />

              <AnimatePresence>
                {revealed && (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex w-full flex-col items-center gap-4"
                  >
                    <CardActions cardRef={cardRef} card={collectible} />

                    {!collected ? (
                      <div className="flex flex-col items-center gap-2">
                        <Button size="lg" onClick={() => setGameOpen(true)}>
                          <FrisbeeIcon /> Play to unlock figurine
                        </Button>
                        <p className="text-xs font-semibold text-ink/40">
                          Win the frisbee game to add it to your kennel
                        </p>
                      </div>
                    ) : (
                      <CollectedBanner unlocks={unlocks} onReset={reset} />
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <GameModal
                open={gameOpen}
                onOpenChange={setGameOpen}
                card={collectible}
                onWin={handleWin}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function CollectedBanner({
  unlocks,
  onReset,
}: {
  unlocks: string[];
  onReset: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex w-full max-w-md flex-col items-center gap-3 rounded-toy border-3 border-outline bg-rarity-uncommon/15 p-5 text-center"
    >
      <div className="inline-flex items-center gap-2 font-display text-xl font-extrabold">
        <PawPrint className="size-6 text-rarity-uncommon" /> Added to your kennel!
      </div>
      {unlocks.length > 0 && (
        <div className="flex flex-wrap justify-center gap-2">
          {unlocks.map((u) => (
            <motion.span
              key={u}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring" }}
              className="inline-flex items-center gap-1 rounded-full border-3 border-outline bg-amber px-3 py-1 text-xs font-extrabold"
            >
              <Sparkles className="size-3.5" /> {u}
            </motion.span>
          ))}
        </div>
      )}
      <div className="mt-1 flex gap-2">
        <Button asChild variant="secondary">
          <Link href="/kennel">View Kennel</Link>
        </Button>
        <Button onClick={onReset}>Collect another</Button>
      </div>
    </motion.div>
  );
}

function Stepper({ stage }: { stage: Stage }) {
  const steps = [
    { key: "upload", label: "Upload" },
    { key: "scanning", label: "Identify" },
    { key: "reveal", label: "Reveal" },
  ];
  const idx = steps.findIndex((s) => s.key === stage);
  return (
    <div className="mx-auto flex max-w-md items-center justify-center gap-2">
      {steps.map((s, i) => (
        <React.Fragment key={s.key}>
          <div className="flex items-center gap-2">
            <span
              className={`grid size-8 place-items-center rounded-full border-3 border-outline text-sm font-extrabold transition-colors ${
                i <= idx ? "bg-amber text-ink" : "bg-white text-ink/40"
              }`}
            >
              {i + 1}
            </span>
            <span
              className={`text-sm font-bold ${
                i <= idx ? "text-ink" : "text-ink/40"
              }`}
            >
              {s.label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <span
              className={`h-1 w-6 rounded-full ${
                i < idx ? "bg-amber" : "bg-ink/15"
              }`}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
