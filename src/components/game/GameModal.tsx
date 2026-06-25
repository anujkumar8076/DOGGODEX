"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, Trophy } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FrisbeeGame, type GameResult } from "./FrisbeeGame";
import { DoodleDog } from "@/components/brand/DoodleDog";
import { FrisbeeIcon } from "@/components/brand/icons";
import { celebrate } from "@/lib/confetti";
import { sfx } from "@/lib/sound";
import type { DogCard, IdentifyResult } from "@/lib/types";

type Phase = "intro" | "playing" | "win" | "lose";

interface GameModalProps {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  card: IdentifyResult | DogCard;
  /** Called once, on the first successful catch — parent persists + celebrates. */
  onWin: (result: GameResult) => void;
}

export function GameModal({ open, onOpenChange, card, onWin }: GameModalProps) {
  const [phase, setPhase] = React.useState<Phase>("intro");
  const [result, setResult] = React.useState<GameResult | null>(null);
  const [attempt, setAttempt] = React.useState(0);
  const wonRef = React.useRef(false);

  // reset whenever the modal re-opens
  React.useEffect(() => {
    if (open) {
      setPhase("intro");
      setResult(null);
      setAttempt(0);
      wonRef.current = false;
    }
  }, [open]);

  const handleResult = (r: GameResult) => {
    setResult(r);
    if (r.success) {
      setPhase("win");
      if (!wonRef.current) {
        wonRef.current = true;
        onWin(r);
        celebrate();
      }
    } else {
      setPhase("lose");
    }
  };

  const photo =
    "image" in card && card.image.startsWith("data:") ? card.image : null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl bg-cream" hideClose={phase === "playing"}>
        <DialogTitle className="sr-only">Frisbee mini-game</DialogTitle>
        <DialogDescription className="sr-only">
          Time your tap to catch the frisbee and unlock the figurine.
        </DialogDescription>

        <AnimatePresence mode="wait">
          {phase === "intro" && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center gap-4 py-2 text-center"
            >
              <span className="eyebrow">Final step</span>
              <h2 className="font-display text-3xl font-extrabold">
                Catch to unlock the figurine!
              </h2>
              <p className="max-w-sm text-sm font-semibold text-ink/70">
                Your <b>{card.breed}</b> is ready. Time your tap so the frisbee
                lands in the ring — nail it and the figurine joins your kennel.
              </p>
              <div className="my-1 grid size-28 place-items-center rounded-full border-3 border-outline bg-white shadow-toy">
                {photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={photo}
                    alt=""
                    className="size-full rounded-full object-cover p-1"
                  />
                ) : (
                  <DoodleDog hue={card.hue} build={card.build} className="p-2" />
                )}
              </div>
              <Button size="lg" onClick={() => setPhase("playing")}>
                <FrisbeeIcon /> Throw the frisbee!
              </Button>
            </motion.div>
          )}

          {phase === "playing" && (
            <motion.div
              key={`play-${attempt}`}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="py-1"
            >
              <FrisbeeGame onResult={handleResult} hue={card.hue} build={card.build} />
            </motion.div>
          )}

          {phase === "lose" && (
            <motion.div
              key="lose"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-4 py-4 text-center"
            >
              <motion.div
                animate={{ rotate: [0, -8, 8, -4, 0] }}
                transition={{ duration: 0.6 }}
                className="text-6xl"
              >
                🥏
              </motion.div>
              <h2 className="font-display text-3xl font-extrabold">So close!</h2>
              <p className="max-w-xs text-sm font-semibold text-ink/70">
                The frisbee bounced off. Even champions drop a few — give it
                another go!
              </p>
              <Button
                size="lg"
                onClick={() => {
                  setAttempt((a) => a + 1);
                  setPhase("playing");
                }}
              >
                <RotateCcw /> Try again
              </Button>
            </motion.div>
          )}

          {phase === "win" && result && (
            <motion.div
              key="win"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center gap-3 py-3 text-center"
            >
              <motion.span
                className="eyebrow text-amber-deep"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1, type: "spring" }}
              >
                {result.rating}
              </motion.span>
              <h2 className="font-display text-3xl font-extrabold">
                Figurine unlocked!
              </h2>

              {/* figurine on pedestal */}
              <div className="relative my-2">
                <motion.div
                  className="absolute -inset-6 rounded-full bg-amber/40 blur-xl"
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.div
                  initial={{ scale: 0.2, y: 30, opacity: 0 }}
                  animate={{ scale: 1, y: 0, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 160, damping: 12 }}
                  className="relative grid size-32 place-items-center rounded-3xl border-3 border-outline bg-white shadow-toy-lg"
                  onAnimationComplete={() => sfx.play("unlock")}
                >
                  {photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={photo}
                      alt={card.breed}
                      className="size-full rounded-2xl object-cover p-1"
                    />
                  ) : (
                    <DoodleDog hue={card.hue} build={card.build} className="p-2" />
                  )}
                </motion.div>
                {/* pedestal */}
                <div className="mx-auto -mt-2 h-4 w-28 rounded-b-xl border-3 border-outline bg-amber shadow-toy-sm" />
              </div>

              <div className="flex items-center gap-4 text-sm font-bold">
                <span className="inline-flex items-center gap-1.5 rounded-full border-3 border-outline bg-white px-3 py-1">
                  <Trophy className="size-4 text-amber-deep" /> Score {result.score}
                </span>
                <span className="rounded-full border-3 border-outline bg-white px-3 py-1">
                  ±{Math.round(result.precisionMs)}ms
                </span>
              </div>

              <div className="mt-2 flex w-full max-w-sm flex-col gap-2 sm:flex-row">
                <Button asChild variant="secondary" className="flex-1">
                  <Link href="/kennel">Go to Kennel</Link>
                </Button>
                <Button
                  className="flex-1"
                  onClick={() => onOpenChange(false)}
                >
                  Collect another
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
