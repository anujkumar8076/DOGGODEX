"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { DoodleDog } from "@/components/brand/DoodleDog";
import { Badge } from "@/components/ui/badge";
import { DogDetailModal } from "@/components/kennel/DogDetailModal";
import { BREEDS } from "@/lib/breeds";
import { rarityMeta } from "@/lib/rarity";
import { useKennel } from "@/hooks/useKennel";
import { useMounted } from "@/hooks/useMounted";
import type { DogCard } from "@/lib/types";
import { cn, pad } from "@/lib/utils";

export function DexView() {
  const mounted = useMounted();
  const { cards } = useKennel();
  const [selected, setSelected] = React.useState<DogCard | null>(null);

  const ownedByBreed = React.useMemo(() => {
    const m = new Map<string, DogCard>();
    for (const c of cards) if (c.breedId && !m.has(c.breedId)) m.set(c.breedId, c);
    return m;
  }, [cards]);

  const discovered = mounted ? ownedByBreed.size : 0;
  const pct = Math.round((discovered / BREEDS.length) * 100);

  return (
    <div className="container max-w-5xl py-10">
      <div className="mb-2 text-center">
        <span className="eyebrow">gotta collect &apos;em all</span>
        <h1 className="mt-1 font-display text-4xl font-extrabold sm:text-5xl">
          The DoggoDex
        </h1>
        <p className="mt-2 font-semibold text-ink/60">
          {BREEDS.length} breeds to discover. Mystery Mutts are off the books.
        </p>
      </div>

      {/* completion bar */}
      <div className="mx-auto mt-6 max-w-md">
        <div className="mb-1 flex justify-between text-sm font-extrabold">
          <span>Dex completion</span>
          <span className="tabular-nums">
            {discovered}/{BREEDS.length} · {pct}%
          </span>
        </div>
        <div className="h-5 overflow-hidden rounded-full border-3 border-outline bg-white">
          <motion.div
            className="h-full rounded-full bg-amber"
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* grid */}
      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {BREEDS.map((b, i) => {
          const owned = mounted ? ownedByBreed.get(b.id) : undefined;
          const rm = rarityMeta(b.baseRarity);
          return (
            <motion.button
              key={b.id}
              type="button"
              disabled={!owned}
              onClick={() => owned && setSelected(owned)}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.02, 0.4) }}
              whileHover={owned ? { y: -5 } : { rotate: [0, -2, 2, 0] }}
              className={cn(
                "toy-panel relative flex flex-col items-center p-3 text-center transition-shadow",
                owned ? "bg-white" : "cursor-default bg-ink/5"
              )}
            >
              <span className="absolute left-2 top-2 font-pixel text-[0.55rem] text-ink/40">
                #{pad(i + 1)}
              </span>

              <div className="grid aspect-square w-full place-items-center">
                <DoodleDog
                  hue={b.hue}
                  build={b.build}
                  variant={owned ? "full" : "silhouette"}
                  className={cn("p-2", owned && "animate-bob-tilt")}
                />
              </div>

              <p className="mt-1 line-clamp-1 font-display text-sm font-extrabold">
                {owned ? b.name : "???"}
              </p>
              {owned ? (
                <Badge className={cn("mt-1 scale-90", rm.badgeClass)}>
                  {rm.emoji} {b.baseRarity}
                </Badge>
              ) : (
                <span className="mt-1 font-pixel text-[0.5rem] text-ink/40">
                  undiscovered
                </span>
              )}
            </motion.button>
          );
        })}
      </div>

      <DogDetailModal
        card={selected}
        onOpenChange={(v) => !v && setSelected(null)}
        readOnly
      />
    </div>
  );
}
