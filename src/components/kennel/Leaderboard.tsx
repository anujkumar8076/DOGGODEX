"use client";

import { Medal } from "lucide-react";
import { useLeaderboard } from "@/hooks/useLeaderboard";
import { useMounted } from "@/hooks/useMounted";

const PLACE = ["🥇", "🥈", "🥉"];

export function Leaderboard() {
  const mounted = useMounted();
  const { entries } = useLeaderboard();

  return (
    <section className="toy-panel p-5">
      <div className="mb-4 flex items-center gap-2">
        <Medal className="size-5 text-amber-deep" />
        <h3 className="font-display text-xl font-extrabold">Frisbee High Scores</h3>
      </div>

      {!mounted || entries.length === 0 ? (
        <p className="rounded-xl border-3 border-dashed border-outline bg-white/60 p-4 text-center text-sm font-semibold text-ink/50">
          No scores yet — win the frisbee game to set a record! 🥏
        </p>
      ) : (
        <ol className="space-y-2">
          {entries.map((e, i) => (
            <li
              key={`${e.at}-${i}`}
              className="flex items-center justify-between rounded-xl border-3 border-outline bg-white px-3 py-2"
            >
              <span className="flex items-center gap-2 font-bold">
                <span className="w-6 text-center">{PLACE[i] ?? i + 1}</span>
                <span className="truncate">{e.breed}</span>
              </span>
              <span className="flex items-center gap-3 text-sm">
                <span className="font-extrabold tabular-nums">{e.score}</span>
                <span className="tabular-nums text-ink/40">±{e.precisionMs}ms</span>
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
