import { BREEDS } from "./breeds";
import { buildIdentifyResult } from "./identify";
import type { DailyPullState, DogCard, LeaderboardEntry } from "./types";
import { clamp, hashString, makeId, seededRandom } from "./utils";

/* ------------------------------------------------------------------ *
 *  Keys + low-level helpers (all SSR-safe)
 * ------------------------------------------------------------------ */
const KEYS = {
  kennel: "doggodex.kennel.v1",
  daily: "doggodex.daily.v1",
  leaderboard: "doggodex.leaderboard.v1",
  sound: "doggodex.sound.v1",
} as const;

export const CHANGE_EVENT = "doggodex:change";

function isBrowser() {
  return typeof window !== "undefined";
}

function read<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: { key } }));
  } catch {
    /* quota / private mode — fail silently, app still works in-session */
  }
}

/* ------------------------------------------------------------------ *
 *  Kennel
 * ------------------------------------------------------------------ */
export function getKennel(): DogCard[] {
  return read<DogCard[]>(KEYS.kennel, []);
}

export function addCard(card: DogCard): DogCard[] {
  const next = [card, ...getKennel()];
  write(KEYS.kennel, next);
  return next;
}

export function removeCard(id: string): DogCard[] {
  const next = getKennel().filter((c) => c.id !== id);
  write(KEYS.kennel, next);
  return next;
}

export function clearKennel() {
  write(KEYS.kennel, []);
}

/* ------------------------------------------------------------------ *
 *  Daily Mystery Pull
 * ------------------------------------------------------------------ */
export function todayKey(now = new Date()): string {
  return now.toISOString().slice(0, 10); // YYYY-MM-DD
}

export function getDailyState(): DailyPullState {
  return read<DailyPullState>(KEYS.daily, { lastClaim: null, streak: 0 });
}

export function canClaimDaily(now = new Date()): boolean {
  return getDailyState().lastClaim !== todayKey(now);
}

/** Generate the deterministic dog-of-the-day (same for everyone, every day). */
export function generateDailyDog(dateKey = todayKey()): DogCard {
  const seed = hashString("daily-" + dateKey);
  const rand = seededRandom(seed);
  const breed = BREEDS[Math.floor(rand() * BREEDS.length)];
  // Daily pulls skew lucky: higher confidence band, occasional mystery.
  const confidence = clamp(Math.round(70 + rand() * 30), 55, 99);

  const result = buildIdentifyResult(
    { breedId: breed.id, confidence },
    { shinyRoll: rand(), seed }
  );

  return {
    ...result,
    id: `daily_${dateKey}`,
    image: "", // procedural doodle (no upload)
    collectedAt: new Date().toISOString(),
    source: "daily",
  };
}

/** Claim today's pull and advance the streak. Returns the card or null. */
export function claimDaily(now = new Date()): DogCard | null {
  if (!canClaimDaily(now)) return null;
  const state = getDailyState();
  const today = todayKey(now);
  const yesterday = todayKey(new Date(now.getTime() - 86400000));
  const streak = state.lastClaim === yesterday ? state.streak + 1 : 1;

  write(KEYS.daily, { lastClaim: today, streak } satisfies DailyPullState);

  const card = generateDailyDog(today);
  // Give the persisted card a unique id so multiple days coexist.
  const stored: DogCard = { ...card, id: makeId("daily") };
  addCard(stored);
  return stored;
}

/* ------------------------------------------------------------------ *
 *  Leaderboard (frisbee mini-game)
 * ------------------------------------------------------------------ */
export function getLeaderboard(): LeaderboardEntry[] {
  return read<LeaderboardEntry[]>(KEYS.leaderboard, []);
}

export function addScore(entry: LeaderboardEntry): LeaderboardEntry[] {
  const next = [...getLeaderboard(), entry]
    .sort((a, b) => b.score - a.score || a.precisionMs - b.precisionMs)
    .slice(0, 8);
  write(KEYS.leaderboard, next);
  return next;
}

/* ------------------------------------------------------------------ *
 *  Sound preference
 * ------------------------------------------------------------------ */
export function getSoundEnabled(): boolean {
  return read<boolean>(KEYS.sound, false);
}
export function setSoundEnabled(v: boolean) {
  write(KEYS.sound, v);
}

/* ------------------------------------------------------------------ *
 *  Demo kennel (powers the "View Demo Kennel" CTA — never persisted)
 * ------------------------------------------------------------------ */
export function getDemoCards(): DogCard[] {
  const picks = [
    "saint-bernard",
    "corgi",
    "husky",
    "shiba-inu",
    "samoyed",
    "dachshund",
    "alaskan-malamute",
    "frenchie",
  ];
  return picks.map((id, i) => {
    const breed = BREEDS.find((b) => b.id === id)!;
    const seed = hashString("demo-" + id);
    const rand = seededRandom(seed);
    const result = buildIdentifyResult(
      { breedId: id, confidence: 92 - (i % 3) * 6 },
      { shinyRoll: i === 0 ? 0.01 : rand(), seed }
    );
    return {
      ...result,
      breed: breed.name,
      isMystery: false,
      id: `demo_${id}`,
      image: "",
      collectedAt: new Date(Date.now() - i * 86400000 * 2).toISOString(),
      source: "upload",
    } satisfies DogCard;
  });
}
