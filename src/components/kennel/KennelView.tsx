"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, Info, Upload } from "lucide-react";
import { KennelStats } from "./KennelStats";
import { KennelGrid } from "./KennelGrid";
import { EmptyKennel } from "./EmptyKennel";
import { DailyPullCard } from "./DailyPullCard";
import { AchievementShelf } from "./AchievementShelf";
import { Leaderboard } from "./Leaderboard";
import { DogDetailModal } from "./DogDetailModal";
import { Button } from "@/components/ui/button";
import { useKennel } from "@/hooks/useKennel";
import { useMounted } from "@/hooks/useMounted";
import { getDemoCards } from "@/lib/storage";
import { BREEDS } from "@/lib/breeds";
import type { DogCard } from "@/lib/types";

export function KennelView({ demo = false }: { demo?: boolean }) {
  const mounted = useMounted();
  const { cards, remove } = useKennel();
  const [selected, setSelected] = React.useState<DogCard | null>(null);

  const demoCards = React.useMemo(() => getDemoCards(), []);
  const data = demo ? demoCards : cards;

  const discovered = new Set(
    data.filter((c) => c.breedId).map((c) => c.breedId)
  ).size;

  return (
    <div className="container max-w-5xl py-10">
      {/* header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">{demo ? "Sample collection" : "Your collection"}</span>
          <h1 className="mt-1 font-display text-4xl font-extrabold sm:text-5xl">
            {demo ? "Demo Kennel" : "My Kennel"}
          </h1>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="cream" size="sm">
            <Link href="/dex">
              <BookOpen className="size-4" /> Dex {mounted && !demo ? `${discovered}/${BREEDS.length}` : ""}
            </Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/play">
              <Upload className="size-4" /> Collect
            </Link>
          </Button>
        </div>
      </div>

      {demo && (
        <div className="mb-6 flex items-center gap-3 rounded-toy border-3 border-outline bg-sky/15 p-4">
          <Info className="size-5 shrink-0 text-sky-deep" />
          <p className="text-sm font-semibold text-ink/75">
            This is a sample kennel to show off the vibe. Your real collection
            saves automatically as you play —{" "}
            <Link href="/play" className="font-extrabold text-sky-deep underline">
              start collecting
            </Link>
            .
          </p>
        </div>
      )}

      {/* stats */}
      <KennelStats cards={data} />

      {/* daily pull (live kennel only) */}
      {!demo && (
        <div className="mt-6">
          <DailyPullCard />
        </div>
      )}

      {/* grid / empty */}
      <div className="mt-8">
        {!mounted && !demo ? (
          <GridSkeleton />
        ) : data.length === 0 ? (
          <EmptyKennel />
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <KennelGrid cards={data} onOpen={setSelected} />
          </motion.div>
        )}
      </div>

      {/* meta sections */}
      {!demo && mounted && data.length > 0 && (
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <AchievementShelf cards={data} />
          <Leaderboard />
        </div>
      )}

      <DogDetailModal
        card={selected}
        onOpenChange={(v) => !v && setSelected(null)}
        onRemove={remove}
        readOnly={demo}
      />
    </div>
  );
}

function GridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="aspect-[3/4.15] animate-pulse rounded-toy border-3 border-outline bg-white/60"
        />
      ))}
    </div>
  );
}
