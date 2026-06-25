"use client";

import {
  CalendarHeart,
  Crown,
  Gem,
  HelpCircle,
  Home,
  Lock,
  Sparkles,
  Star,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { ACHIEVEMENTS, unlockedAchievements } from "@/lib/achievements";
import type { DogCard } from "@/lib/types";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  Sparkles,
  Users,
  Home,
  Gem,
  Crown,
  Star,
  HelpCircle,
  CalendarHeart,
};

export function AchievementShelf({ cards }: { cards: DogCard[] }) {
  const unlocked = unlockedAchievements(cards);
  const count = unlocked.size;

  return (
    <section className="toy-panel p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-xl font-extrabold">Achievements</h3>
        <span className="rounded-full border-3 border-outline bg-amber px-3 py-0.5 text-sm font-extrabold">
          {count}/{ACHIEVEMENTS.length}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
        {ACHIEVEMENTS.map((a) => {
          const Icon = ICONS[a.icon] ?? Star;
          const got = unlocked.has(a.id);
          return (
            <Tooltip key={a.id}>
              <TooltipTrigger asChild>
                <div
                  className={cn(
                    "grid aspect-square cursor-help place-items-center rounded-2xl border-3 border-outline transition-transform hover:-translate-y-1",
                    got ? "bg-amber shadow-toy-sm" : "bg-ink/5"
                  )}
                >
                  {got ? (
                    <Icon className="size-7 text-ink" strokeWidth={2.4} />
                  ) : (
                    <Lock className="size-6 text-ink/30" strokeWidth={2.4} />
                  )}
                </div>
              </TooltipTrigger>
              <TooltipContent className="max-w-[14rem] text-center">
                <p className="font-extrabold">{a.title}</p>
                <p className="font-medium opacity-80">{a.description}</p>
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </section>
  );
}
