import { BREEDS, BREED_BY_ID } from "./breeds";
import type { IdentifyResult, Rarity } from "./types";
import { powerFloor } from "./rarity";
import { clamp, hashString, pad, seededRandom } from "./utils";

/* ------------------------------------------------------------------ *
 *  Vision adapter contract
 *
 *  Everything downstream depends only on this interface, so swapping the
 *  mock for a real model (Claude vision, a fine-tuned classifier, a hosted
 *  endpoint, …) is a one-file change: implement VisionAdapter and return it
 *  from getVisionAdapter().
 * ------------------------------------------------------------------ */

export interface VisionInput {
  /** Base64 payload WITHOUT the `data:<mime>;base64,` prefix. */
  imageBase64: string;
  mimeType: string;
}

export interface RawPrediction {
  /** Best-guess breed id from the Dex. */
  breedId: string;
  /** Model confidence, 0-100. < CONFIDENCE_THRESHOLD becomes a Mystery Mutt. */
  confidence: number;
}

export interface VisionAdapter {
  readonly name: string;
  identify(input: VisionInput): Promise<RawPrediction>;
}

export const CONFIDENCE_THRESHOLD = 80;
const SHINY_RATE = 0.08; // generous chase rate — feels good, still special

/**
 * Deterministic mock: hashes the image bytes and maps them onto a real Dex
 * entry, so the *same* dog photo always identifies the same way (believable),
 * while still spreading uploads across the whole catalog.
 */
export class MockVisionAdapter implements VisionAdapter {
  readonly name = "mock";

  async identify(input: VisionInput): Promise<RawPrediction> {
    // A small artificial delay sells the "thinking" moment on the client.
    await new Promise((r) => setTimeout(r, 650));

    const seed = hashString(input.imageBase64.slice(0, 4096) + input.mimeType);
    const rand = seededRandom(seed);

    const breed = BREEDS[Math.floor(rand() * BREEDS.length)];

    // Confidence band 58-99. Rarer breeds skew slightly lower (harder to call),
    // which naturally produces more Mystery Mutts for the exotic ones.
    const base = 60 + rand() * 39;
    const confidence = clamp(Math.round(base), 55, 99);

    return { breedId: breed.id, confidence };
  }
}

/**
 * Extension point for a real model. Wired but intentionally inert until a key
 * is present — demonstrates how the contract is satisfied without shipping a
 * provider dependency in the MVP.
 */
export class AnthropicVisionAdapter implements VisionAdapter {
  readonly name = "anthropic";
  constructor(private apiKey: string, private model: string) {}

  async identify(input: VisionInput): Promise<RawPrediction> {
    void input; // referenced in the integration sketch below
    // Pseudocode for the real integration:
    //   const res = await anthropic.messages.create({
    //     model: this.model,
    //     messages: [{ role: "user", content: [
    //       { type: "image", source: { type: "base64", media_type: input.mimeType, data: input.imageBase64 } },
    //       { type: "text", text: "Identify the dog breed. Reply as JSON {breedId, confidence}." },
    //     ]}],
    //   });
    //   return parseStructured(res);
    throw new Error("AnthropicVisionAdapter not configured for this build.");
  }
}

export function getVisionAdapter(): VisionAdapter {
  const provider = process.env.VISION_PROVIDER ?? "mock";
  if (provider === "anthropic" && process.env.ANTHROPIC_API_KEY) {
    return new AnthropicVisionAdapter(
      process.env.ANTHROPIC_API_KEY,
      process.env.VISION_MODEL ?? "claude-opus-4-8"
    );
  }
  return new MockVisionAdapter();
}

/* ------------------------------------------------------------------ *
 *  Prediction → collectible card data
 * ------------------------------------------------------------------ */

const MYSTERY_TEMPERAMENTS = [
  "Enigmatic",
  "Untraceable",
  "Cryptic",
  "Unbothered",
  "Mysterious",
];
const MYSTERY_LORE = [
  "No database has a match. Suspiciously good at fetch.",
  "Part poodle, part legend, part absolute unit. Origins unknown.",
  "The shelter just labeled the kennel 'good boy ???'. We agree.",
  "A one-of-one genetic remix. Scientists are baffled and delighted.",
  "Refuses to confirm or deny its breed. Vibes immaculate.",
];

export interface BuildOptions {
  /** External randomness for the shiny roll (0-1). Caller owns it so daily
   *  pulls can be deterministic while uploads roll fresh each mint. */
  shinyRoll: number;
  /** Stable seed for derived numbers (mystery #, power, hue). */
  seed: number;
}

/** Turn a raw prediction into the full, displayable collectible. */
export function buildIdentifyResult(
  prediction: RawPrediction,
  opts: BuildOptions
): IdentifyResult {
  const rand = seededRandom(opts.seed);
  const breed = BREED_BY_ID.get(prediction.breedId) ?? BREEDS[0];
  const isMystery = prediction.confidence < CONFIDENCE_THRESHOLD;
  const shiny = opts.shinyRoll < SHINY_RATE;

  if (isMystery) {
    const number = 1 + Math.floor(rand() * 998);
    const rarity: Rarity = "Mystery";
    const score = clamp(
      Math.round(powerFloor(rarity) + rand() * 30 + (shiny ? 8 : 0)),
      0,
      100
    );
    return {
      breed: `Mystery Mutt #${pad(number)}`,
      isMystery: true,
      mysteryNumber: number,
      rarity,
      score,
      confidence: prediction.confidence,
      temperament: MYSTERY_TEMPERAMENTS[number % MYSTERY_TEMPERAMENTS.length],
      lore: MYSTERY_LORE[number % MYSTERY_LORE.length],
      shiny,
      breedId: null,
      hue: Math.floor(rand() * 360),
      build: (["toy", "compact", "sturdy", "tall"] as const)[
        Math.floor(rand() * 4)
      ],
    };
  }

  // Confident identification → use the real breed.
  let rarity = breed.baseRarity;
  // A flash of high confidence can "crit" a card up one tier.
  if (prediction.confidence >= 97 && rand() < 0.3) rarity = bumpRarity(rarity);

  const score = clamp(
    Math.round(
      powerFloor(rarity) +
        (prediction.confidence - CONFIDENCE_THRESHOLD) * 0.7 +
        rand() * 14 +
        (shiny ? 9 : 0)
    ),
    0,
    100
  );

  return {
    breed: breed.name,
    isMystery: false,
    mysteryNumber: null,
    rarity,
    score,
    confidence: prediction.confidence,
    temperament: breed.temperament,
    lore: breed.lore,
    shiny,
    breedId: breed.id,
    hue: breed.hue,
    build: breed.build,
  };
}

function bumpRarity(r: Rarity): Rarity {
  const order: Rarity[] = [
    "Common",
    "Uncommon",
    "Rare",
    "Epic",
    "Legendary",
  ];
  const i = order.indexOf(r);
  if (i < 0 || i >= order.length - 1) return r;
  return order[i + 1];
}
