import type { Rarity } from "./types";

export interface RarityMeta {
  label: Rarity;
  /** Tailwind text/border/bg helpers tuned for the toy look. */
  badgeClass: string;
  glow: string;
  ring: string;
  /** 0-5 weight used to size the power floor. */
  weight: number;
  emoji: string;
}

export const RARITY_META: Record<Rarity, RarityMeta> = {
  Common: {
    label: "Common",
    badgeClass: "bg-rarity-common text-white border-outline",
    glow: "0 0 0 0 transparent",
    ring: "ring-rarity-common",
    weight: 0,
    emoji: "🐾",
  },
  Uncommon: {
    label: "Uncommon",
    badgeClass: "bg-rarity-uncommon text-white border-outline",
    glow: "0 0 22px rgba(79,178,134,0.55)",
    ring: "ring-rarity-uncommon",
    weight: 1,
    emoji: "🍀",
  },
  Rare: {
    label: "Rare",
    badgeClass: "bg-rarity-rare text-white border-outline",
    glow: "0 0 26px rgba(91,141,239,0.6)",
    ring: "ring-rarity-rare",
    weight: 2,
    emoji: "💎",
  },
  Epic: {
    label: "Epic",
    badgeClass: "bg-rarity-epic text-white border-outline",
    glow: "0 0 30px rgba(165,107,224,0.65)",
    ring: "ring-rarity-epic",
    weight: 3,
    emoji: "🔮",
  },
  Legendary: {
    label: "Legendary",
    badgeClass: "bg-rarity-legendary text-ink border-outline",
    glow: "0 0 38px rgba(232,159,61,0.85)",
    ring: "ring-rarity-legendary",
    weight: 4,
    emoji: "👑",
  },
  Mystery: {
    label: "Mystery",
    badgeClass: "bg-rarity-mystery text-white border-outline",
    glow: "0 0 32px rgba(108,92,231,0.7)",
    ring: "ring-rarity-mystery",
    weight: 3,
    emoji: "❓",
  },
};

export const ALL_RARITIES: Rarity[] = [
  "Common",
  "Uncommon",
  "Rare",
  "Epic",
  "Legendary",
];

/** Raw hex gradient stops per rarity — used where Tailwind classes can't reach
 *  (Canvas, Satori/OG image generation). `ink` = use dark text on this frame. */
export const RARITY_HEX: Record<Rarity, { from: string; to: string; ink: boolean }> = {
  Common: { from: "#EEE1C2", to: "#C2A875", ink: true },
  Uncommon: { from: "#BCEFCF", to: "#3FAE7E", ink: true },
  Rare: { from: "#C6D9FC", to: "#4E7AE0", ink: false },
  Epic: { from: "#E6CDF7", to: "#9A5FD6", ink: false },
  Legendary: { from: "#F7D88C", to: "#C97F22", ink: true },
  Mystery: { from: "#6E5FB0", to: "#241F45", ink: false },
};

export function rarityMeta(r: Rarity): RarityMeta {
  return RARITY_META[r];
}

/** Power floor by rarity so Legendary cards generally beat Commons in battle. */
export function powerFloor(r: Rarity): number {
  return 45 + RARITY_META[r].weight * 11;
}
