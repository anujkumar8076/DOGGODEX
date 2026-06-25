"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Flame, Gift } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { DogCard } from "@/components/card/DogCard";
import { useDailyPull } from "@/hooks/useDailyPull";
import { useMounted } from "@/hooks/useMounted";
import { celebrate, shinyBurst } from "@/lib/confetti";
import { sfx } from "@/lib/sound";
import type { DogCard as DogCardType } from "@/lib/types";

export function DailyPullCard() {
  const mounted = useMounted();
  const { canClaim, streak, claim } = useDailyPull();
  const [pulled, setPulled] = React.useState<DogCardType | null>(null);
  const [open, setOpen] = React.useState(false);

  const onClaim = () => {
    const card = claim();
    if (!card) return;
    setPulled(card);
    setOpen(true);
    sfx.play("daily");
    if (card.shiny) shinyBurst();
    else celebrate();
  };

  const available = mounted && canClaim;

  return (
    <>
      <div className="toy-panel relative overflow-hidden bg-gradient-to-br from-sky-soft to-sky p-5 text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)",
            backgroundSize: "14px 14px",
          }}
        />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <motion.span
              className="grid size-14 place-items-center rounded-2xl border-3 border-outline bg-cream text-3xl"
              animate={available ? { rotate: [0, -8, 8, 0], y: [0, -4, 0] } : {}}
              transition={{ duration: 1.6, repeat: Infinity }}
            >
              🎁
            </motion.span>
            <div>
              <h3 className="font-display text-xl font-extrabold text-ink drop-shadow-[1px_1px_0_#fff6]">
                Daily Mystery Pull
              </h3>
              <p className="text-sm font-bold text-ink/70">
                {available
                  ? "A free dog is waiting for you today!"
                  : "Claimed! A fresh pup drops tomorrow."}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {mounted && streak > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full border-3 border-outline bg-amber px-3 py-1 text-sm font-extrabold text-ink">
                <Flame className="size-4" /> {streak} day{streak > 1 ? "s" : ""}
              </span>
            )}
            <Button
              variant="cream"
              onClick={onClaim}
              disabled={!available}
            >
              <Gift /> {available ? "Claim" : "Claimed"}
            </Button>
          </div>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-cream">
          <DialogTitle className="text-center">Daily pull!</DialogTitle>
          <DialogDescription className="text-center font-semibold text-ink/60">
            Straight into your kennel. Come back tomorrow for another.
          </DialogDescription>
          {pulled && (
            <motion.div
              initial={{ scale: 0.6, rotate: -6, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 150, damping: 13 }}
              className="mx-auto my-2 [perspective:1000px]"
            >
              <DogCard card={pulled} />
            </motion.div>
          )}
          <Button onClick={() => setOpen(false)}>Sweet!</Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
