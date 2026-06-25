"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Home, Upload } from "lucide-react";
import { DogCard } from "@/components/card/DogCard";
import { Button } from "@/components/ui/button";
import { useKennel } from "@/hooks/useKennel";
import { celebrate, shinyBurst } from "@/lib/confetti";
import { sfx } from "@/lib/sound";
import type { DogCard as DogCardType, IdentifyResult } from "@/lib/types";
import { makeId } from "@/lib/utils";

export function SharedCardView({ card }: { card: IdentifyResult }) {
  const { add } = useKennel();
  const [adopted, setAdopted] = React.useState(false);

  const adopt = () => {
    if (adopted) return;
    const stored: DogCardType = {
      ...card,
      id: makeId("gift"),
      image: "", // gifted cards render with the procedural illustration
      collectedAt: new Date().toISOString(),
      source: "upload",
    };
    add(stored);
    setAdopted(true);
    sfx.play("unlock");
    if (card.shiny) shinyBurst();
    else celebrate();
  };

  return (
    <div className="container max-w-3xl py-12">
      <div className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 14 }}
          className="flex justify-center [perspective:1000px]"
        >
          <DogCard card={card} />
        </motion.div>

        <div className="text-center md:text-left">
          <span className="eyebrow">someone shared a card with you</span>
          <h1 className="mt-2 font-display text-4xl font-extrabold leading-tight">
            {card.isMystery ? "A wild Mystery Mutt!" : `Meet this ${card.breed}`}
          </h1>
          <p className="mt-3 font-semibold text-ink/65">
            {card.isMystery
              ? "An unidentified good boy of legend. Adopt a copy into your own kennel."
              : `A ${card.rarity} ${card.breed} with ${card.score} power. Adopt a copy into your own kennel — it's free.`}
          </p>

          <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row md:items-start">
            {!adopted ? (
              <Button size="xl" onClick={adopt}>
                <Home /> Adopt this good boy
              </Button>
            ) : (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center gap-3 sm:flex-row"
              >
                <span className="inline-flex items-center gap-2 rounded-full border-3 border-outline bg-rarity-uncommon px-4 py-2 font-extrabold text-white shadow-toy-sm">
                  <Check strokeWidth={3} /> Added to your kennel!
                </span>
                <Button asChild variant="secondary">
                  <Link href="/kennel">View Kennel</Link>
                </Button>
              </motion.div>
            )}
          </div>

          <div className="mt-8 rounded-toy border-3 border-dashed border-outline bg-white/60 p-4">
            <p className="text-sm font-bold">Want your own?</p>
            <p className="mb-3 text-sm font-semibold text-ink/60">
              Upload any dog photo and mint a card like this in seconds.
            </p>
            <Button asChild variant="cream" size="sm">
              <Link href="/play">
                <Upload className="size-4" /> Make your own card
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
