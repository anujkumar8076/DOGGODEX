"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { DogCard } from "./DogCard";
import { PawIcon } from "@/components/brand/icons";
import { rarityMeta } from "@/lib/rarity";
import { celebrate, shinyBurst } from "@/lib/confetti";
import { sfx } from "@/lib/sound";
import type { IdentifyResult } from "@/lib/types";
import { cn } from "@/lib/utils";

type Stage = "sealed" | "opening" | "revealed";

interface PackRevealProps {
  card: IdentifyResult;
  /** Fired once the card has flipped fully into view. */
  onRevealed?: () => void;
  cardRef?: React.RefObject<HTMLDivElement | null>;
}

export function PackReveal({ card, onRevealed, cardRef }: PackRevealProps) {
  const [stage, setStage] = React.useState<Stage>("sealed");
  const rm = rarityMeta(card.rarity);
  const special = card.shiny || card.rarity === "Legendary";

  const open = () => {
    if (stage !== "sealed") return;
    setStage("opening");
    sfx.play("reveal");
    window.setTimeout(() => {
      setStage("revealed");
      onRevealed?.();
      if (card.shiny) {
        sfx.play("shiny");
        shinyBurst();
      } else {
        sfx.play("unlock");
      }
      if (card.rarity === "Legendary") celebrate();
    }, 850);
  };

  return (
    <div className="relative grid place-items-center [perspective:1200px]">
      {/* aura */}
      <div
        className="pointer-events-none absolute size-72 rounded-full blur-2xl transition-opacity duration-500"
        style={{ background: rm.glow, opacity: stage === "sealed" ? 0.5 : 0.9 }}
      />

      <AnimatePresence mode="wait">
        {stage !== "revealed" ? (
          <motion.button
            key="pack"
            type="button"
            onClick={open}
            disabled={stage === "opening"}
            aria-label="Open your pack"
            className="relative z-10 aspect-[3/4.15] w-[18rem] max-w-[80vw] cursor-pointer rounded-toy border-5 border-outline shadow-toy-xl outline-none"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={
              stage === "opening"
                ? { scale: [1, 1.06, 0.2], rotate: [0, -2, 4], opacity: [1, 1, 0] }
                : { scale: 1, opacity: 1 }
            }
            transition={{ duration: stage === "opening" ? 0.85 : 0.4, ease: "easeInOut" }}
            whileHover={stage === "sealed" ? { scale: 1.03, y: -4 } : undefined}
            whileTap={stage === "sealed" ? { scale: 0.97 } : undefined}
          >
            {/* pack art */}
            <div className="absolute inset-0 overflow-hidden rounded-[1.1rem] bg-gradient-to-br from-amber-soft via-amber to-amber-deep">
              <div className="absolute inset-0 bg-holo bg-[length:300%_100%] animate-shimmer-text opacity-60" />
              <div className="absolute inset-3 rounded-2xl border-3 border-outline border-dashed" />
              <div className="absolute inset-0 grid place-items-center">
                <div
                  className={cn(
                    "grid size-28 place-items-center rounded-full border-5 border-outline bg-cream",
                    stage === "sealed" && "animate-float-y"
                  )}
                >
                  <PawIcon className="size-14 text-ink" />
                </div>
              </div>
              <div className="absolute inset-x-0 top-5 text-center font-display text-2xl font-black uppercase tracking-tight text-ink [text-shadow:2px_2px_0_#fff8]">
                Doggo Pack
              </div>
              {special && (
                <div className="absolute inset-x-0 bottom-16 flex items-center justify-center gap-1 text-ink">
                  <Sparkles className="size-4 animate-wiggle" strokeWidth={3} />
                  <span className="font-pixel text-[0.6rem]">it feels heavy…</span>
                  <Sparkles className="size-4 animate-wiggle" strokeWidth={3} />
                </div>
              )}
            </div>

            {stage === "sealed" && (
              <motion.span
                className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-3 border-outline bg-ink px-4 py-1.5 text-sm font-bold text-cream shadow-toy-sm"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              >
                👆 Tap to rip it open
              </motion.span>
            )}
          </motion.button>
        ) : (
          <motion.div
            key="card"
            className="relative z-10"
            initial={{ rotateY: 90, scale: 0.7, opacity: 0 }}
            animate={{ rotateY: 0, scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 140, damping: 14 }}
          >
            <DogCard ref={cardRef} card={card} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* flash */}
      <AnimatePresence>
        {stage === "opening" && (
          <motion.div
            className="pointer-events-none absolute inset-0 z-20 rounded-full bg-white"
            initial={{ opacity: 0, scale: 0.2 }}
            animate={{ opacity: [0, 0.9, 0], scale: [0.2, 2.4, 3] }}
            transition={{ duration: 0.85, times: [0, 0.6, 1] }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
