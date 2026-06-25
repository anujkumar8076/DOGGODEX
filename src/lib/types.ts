/** Rarity ramp, lowest → highest. Mystery is special-cased (low-confidence). */
export type Rarity =
  | "Common"
  | "Uncommon"
  | "Rare"
  | "Epic"
  | "Legendary"
  | "Mystery";

export const RARITY_ORDER: Rarity[] = [
  "Common",
  "Uncommon",
  "Rare",
  "Epic",
  "Legendary",
  "Mystery",
];

/** A breed entry in the master Dex. */
export interface BreedEntry {
  id: string;
  name: string;
  baseRarity: Rarity;
  temperament: string;
  lore: string;
  /** Hue (0-360) used by the procedural DoodleDog illustration. */
  hue: number;
  /** Rough size archetype, used for the doodle silhouette. */
  build: "toy" | "compact" | "sturdy" | "tall";
}

/** What the vision model returns (pre-card). */
export interface IdentifyResult {
  breed: string;
  /** When confidence < threshold the breed is hidden behind a Mystery Mutt. */
  isMystery: boolean;
  mysteryNumber: number | null;
  rarity: Rarity;
  /** 0-100 battle power. */
  score: number;
  /** 0-100 model confidence. */
  confidence: number;
  temperament: string;
  lore: string;
  /** Shiny chase variant. */
  shiny: boolean;
  /** Breed id for Dex linking (null for mystery mutts). */
  breedId: string | null;
  /** Theme hue for the card art. */
  hue: number;
  build: BreedEntry["build"];
}

/** A fully collected card living in the kennel. */
export interface DogCard extends IdentifyResult {
  id: string;
  /** data URL (upload) or "doodle:<breedId>" sentinel for daily pulls. */
  image: string;
  collectedAt: string;
  source: "upload" | "daily";
  /** Best frisbee catch timing (ms from perfect) at unlock, for flavour. */
  catchMs?: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  /** lucide icon name resolved in the UI. */
  icon: string;
  /** Returns true when unlocked, given the current kennel. */
  test: (cards: DogCard[]) => boolean;
}

export interface LeaderboardEntry {
  score: number;
  /** ms from perfect at moment of catch (lower = better). */
  precisionMs: number;
  breed: string;
  at: string;
}

export interface DailyPullState {
  /** YYYY-MM-DD of the last claimed pull. */
  lastClaim: string | null;
  streak: number;
}
