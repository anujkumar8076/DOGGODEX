"use client";

import { motion } from "framer-motion";
import type { DogCard } from "@/lib/types";

function StatCard({
  value,
  label,
  tone,
  emoji,
  i,
}: {
  value: number;
  label: string;
  tone: string;
  emoji: string;
  i: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.06 }}
      className={`toy-panel flex items-center gap-3 p-4 ${tone}`}
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-xl border-3 border-outline bg-cream text-xl">
        {emoji}
      </span>
      <div className="leading-none">
        <div className="font-display text-2xl font-extrabold tabular-nums">
          {value}
        </div>
        <div className="text-xs font-bold text-ink/60">{label}</div>
      </div>
    </motion.div>
  );
}

export function KennelStats({ cards }: { cards: DogCard[] }) {
  const rare = cards.filter((c) =>
    ["Rare", "Epic", "Legendary"].includes(c.rarity)
  ).length;
  const legendary = cards.filter((c) => c.rarity === "Legendary").length;
  const shiny = cards.filter((c) => c.shiny).length;

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <StatCard i={0} value={cards.length} label="Dogs Collected" tone="bg-white" emoji="🐕" />
      <StatCard i={1} value={rare} label="Rare Dogs" tone="bg-rarity-rare/15" emoji="💎" />
      <StatCard
        i={2}
        value={legendary}
        label="Legendary Dogs"
        tone="bg-rarity-legendary/20"
        emoji="👑"
      />
      <StatCard i={3} value={shiny} label="Shiny Variants" tone="bg-shiny/30" emoji="✨" />
    </div>
  );
}
