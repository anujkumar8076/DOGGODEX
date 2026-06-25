import type { IdentifyResult } from "./types";

/**
 * Card → URL codec. The whole app is backendless, so to *share* or *gift* a
 * card we encode a compact payload into a URL-safe base64 string. The same
 * code powers both the public share page and its dynamic OpenGraph image.
 *
 * The uploaded photo is intentionally NOT encoded (too large for a URL, and
 * OG images can't read it) — shared cards render with the procedural DoodleDog
 * keyed off hue/build, which keeps links short and always unfurls cleanly.
 */
interface Payload {
  b: string; // breed
  r: IdentifyResult["rarity"];
  s: number; // score
  c: number; // confidence
  t: string; // temperament
  l: string; // lore
  sh: 0 | 1; // shiny
  h: number; // hue
  bd: IdentifyResult["build"];
  m: 0 | 1; // isMystery
  n: number | null; // mystery number
  bid: string | null; // breedId
}

function toBase64Url(s: string): string {
  const b64 =
    typeof window === "undefined"
      ? Buffer.from(s, "utf8").toString("base64")
      : btoa(unescape(encodeURIComponent(s)));
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(code: string): string {
  const b64 = code.replace(/-/g, "+").replace(/_/g, "/");
  return typeof window === "undefined"
    ? Buffer.from(b64, "base64").toString("utf8")
    : decodeURIComponent(escape(atob(b64)));
}

export function encodeCard(card: IdentifyResult): string {
  const p: Payload = {
    b: card.breed,
    r: card.rarity,
    s: card.score,
    c: card.confidence,
    t: card.temperament,
    l: card.lore.slice(0, 160),
    sh: card.shiny ? 1 : 0,
    h: card.hue,
    bd: card.build,
    m: card.isMystery ? 1 : 0,
    n: card.mysteryNumber,
    bid: card.breedId,
  };
  return toBase64Url(JSON.stringify(p));
}

/** Returns a renderable card, or null if the code is malformed. */
export function decodeCard(code: string): IdentifyResult | null {
  try {
    const p = JSON.parse(fromBase64Url(code)) as Payload;
    if (!p || typeof p.b !== "string") return null;
    return {
      breed: p.b,
      rarity: p.r,
      score: clampNum(p.s, 0, 100),
      confidence: clampNum(p.c, 0, 100),
      temperament: p.t ?? "Mysterious",
      lore: p.l ?? "",
      shiny: p.sh === 1,
      hue: clampNum(p.h, 0, 360),
      build: p.bd ?? "sturdy",
      isMystery: p.m === 1,
      mysteryNumber: p.n ?? null,
      breedId: p.bid ?? null,
    };
  } catch {
    return null;
  }
}

function clampNum(n: unknown, min: number, max: number): number {
  const v = typeof n === "number" && Number.isFinite(n) ? n : min;
  return Math.min(max, Math.max(min, v));
}

export function shareUrl(card: IdentifyResult, origin: string): string {
  return `${origin}/c/${encodeCard(card)}`;
}
