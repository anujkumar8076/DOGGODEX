import type { Achievement, DogCard } from "./types";

const countBy = (cards: DogCard[], r: string) =>
  cards.filter((c) => c.rarity === r).length;

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "first-catch",
    title: "First Catch",
    description: "Add your very first good boy to the kennel.",
    icon: "Sparkles",
    test: (c) => c.length >= 1,
  },
  {
    id: "pack-of-five",
    title: "The Pack",
    description: "Collect 5 dogs.",
    icon: "Users",
    test: (c) => c.length >= 5,
  },
  {
    id: "kennel-club",
    title: "Kennel Club",
    description: "Collect 10 dogs.",
    icon: "Home",
    test: (c) => c.length >= 10,
  },
  {
    id: "rare-hunter",
    title: "Rare Hunter",
    description: "Collect 3 Rare-or-better dogs.",
    icon: "Gem",
    test: (c) =>
      c.filter((d) => ["Rare", "Epic", "Legendary"].includes(d.rarity)).length >=
      3,
  },
  {
    id: "legend",
    title: "Living Legend",
    description: "Unlock a Legendary dog.",
    icon: "Crown",
    test: (c) => countBy(c, "Legendary") >= 1,
  },
  {
    id: "shiny-hunter",
    title: "Shiny Hunter",
    description: "Unlock a Shiny ✨ variant.",
    icon: "Star",
    test: (c) => c.some((d) => d.shiny),
  },
  {
    id: "mutt-lover",
    title: "Mutt Lover",
    description: "Collect a Mystery Mutt.",
    icon: "HelpCircle",
    test: (c) => c.some((d) => d.isMystery),
  },
  {
    id: "daily-devotion",
    title: "Daily Devotion",
    description: "Claim 3 daily pulls.",
    icon: "CalendarHeart",
    test: (c) => c.filter((d) => d.source === "daily").length >= 3,
  },
];

export function unlockedAchievements(cards: DogCard[]): Set<string> {
  const out = new Set<string>();
  for (const a of ACHIEVEMENTS) if (a.test(cards)) out.add(a.id);
  return out;
}

/** Returns achievements newly unlocked by going from `before` to `after`. */
export function newlyUnlocked(before: DogCard[], after: DogCard[]) {
  const had = unlockedAchievements(before);
  return ACHIEVEMENTS.filter((a) => !had.has(a.id) && a.test(after));
}
