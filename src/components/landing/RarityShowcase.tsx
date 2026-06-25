"use client";

import { motion } from "framer-motion";
import { HelpCircle, Sparkles } from "lucide-react";
import { DogCard } from "@/components/card/DogCard";
import { Badge } from "@/components/ui/badge";
import { ALL_RARITIES, rarityMeta } from "@/lib/rarity";
import type { IdentifyResult } from "@/lib/types";

const SAMPLE: IdentifyResult = {
  breed: "Golden Retriever",
  isMystery: false,
  mysteryNumber: null,
  rarity: "Legendary",
  score: 96,
  confidence: 98,
  temperament: "Friendly",
  lore: "Loves chasing frisbees and making friends. Has never met a stranger, only future best friends.",
  shiny: true,
  breedId: "golden-retriever",
  hue: 40,
  build: "sturdy",
};

export function RarityShowcase() {
  return (
    <section className="container py-16">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        {/* Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: -3 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 120, damping: 14 }}
          className="flex justify-center [perspective:1200px]"
        >
          <DogCard card={SAMPLE} />
        </motion.div>

        {/* Copy + rarity legend */}
        <div>
          <span className="eyebrow">the cards</span>
          <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
            Glossy, tilty, collectible.
          </h2>
          <p className="mt-3 max-w-md font-semibold text-ink/65">
            Every card is hand-styled with a shine sweep, 3D tilt and a power
            score. Move your mouse over it — go on, it likes the attention.
          </p>

          <div className="mt-6">
            <p className="eyebrow mb-2">Six rarities to chase</p>
            <div className="flex flex-wrap gap-2">
              {ALL_RARITIES.map((r) => {
                const m = rarityMeta(r);
                return (
                  <Badge key={r} className={m.badgeClass}>
                    {m.emoji} {r}
                  </Badge>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Feature
              icon={<HelpCircle className="size-5" strokeWidth={2.6} />}
              tone="bg-rarity-mystery text-white"
              title="Mystery Mutt"
              body="Under 80% confidence? You pull a numbered Mystery Mutt — rarer and way more collectible than a known breed."
            />
            <Feature
              icon={<Sparkles className="size-5" strokeWidth={2.6} />}
              tone="bg-shiny text-ink"
              title="Shiny variant"
              body="A lucky few mint as Shiny ✨ — a rainbow-foil chase card you'll want to re-roll for."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Feature({
  icon,
  tone,
  title,
  body,
}: {
  icon: React.ReactNode;
  tone: string;
  title: string;
  body: string;
}) {
  return (
    <div className="toy-panel p-4">
      <div
        className={`mb-2 grid size-10 place-items-center rounded-xl border-3 border-outline ${tone}`}
      >
        {icon}
      </div>
      <h4 className="font-display text-lg font-extrabold">{title}</h4>
      <p className="mt-1 text-sm font-semibold text-ink/65">{body}</p>
    </div>
  );
}
