"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DogCard } from "@/components/card/DogCard";
import { rarityMeta } from "@/lib/rarity";
import type { DogCard as DogCardType, Rarity } from "@/lib/types";
import { cn } from "@/lib/utils";

const FILTERS: ("All" | Rarity)[] = [
  "All",
  "Common",
  "Uncommon",
  "Rare",
  "Epic",
  "Legendary",
  "Mystery",
];

interface KennelGridProps {
  cards: DogCardType[];
  onOpen: (card: DogCardType) => void;
}

export function KennelGrid({ cards, onOpen }: KennelGridProps) {
  const [filter, setFilter] = React.useState<"All" | Rarity>("All");

  const present = new Set(cards.map((c) => c.rarity));
  const visible =
    filter === "All" ? cards : cards.filter((c) => c.rarity === filter);

  return (
    <div>
      {/* filter chips */}
      <div className="mb-5 flex flex-wrap gap-2">
        {FILTERS.filter((f) => f === "All" || present.has(f as Rarity)).map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border-3 border-outline px-3 py-1 text-sm font-bold transition-all",
                active
                  ? "bg-ink text-cream shadow-toy-sm"
                  : "bg-white text-ink/70 hover:-translate-y-0.5"
              )}
            >
              {f !== "All" && <span className="mr-1">{rarityMeta(f as Rarity).emoji}</span>}
              {f}
            </button>
          );
        })}
      </div>

      <motion.div
        layout
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((card) => (
            <motion.button
              key={card.id}
              layout
              type="button"
              onClick={() => onOpen(card)}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={{ y: -6, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="rounded-toy text-left outline-none focus-visible:ring-4 focus-visible:ring-sky"
              aria-label={`Open ${card.breed} card`}
            >
              <DogCard card={card} interactive={false} className="max-w-none" />
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
