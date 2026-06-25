import { NextResponse } from "next/server";
import {
  buildIdentifyResult,
  getVisionAdapter,
} from "@/lib/identify";
import { hashString } from "@/lib/utils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 8 * 1024 * 1024; // 8MB ceiling on the decoded payload

interface Body {
  /** data URL: data:image/png;base64,xxxx */
  image?: string;
  mimeType?: string;
}

function parseDataUrl(image: string): { base64: string; mimeType: string } | null {
  const match = /^data:([^;,]+)?(;base64)?,(.*)$/s.exec(image);
  if (!match) return null;
  const mimeType = match[1] || "image/png";
  const base64 = match[3] || "";
  return { base64, mimeType };
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  if (!body.image || typeof body.image !== "string") {
    return NextResponse.json(
      { error: "Missing `image` (expected a base64 data URL)." },
      { status: 400 }
    );
  }

  const parsed = parseDataUrl(body.image);
  if (!parsed || !parsed.base64) {
    return NextResponse.json(
      { error: "`image` must be a base64 data URL." },
      { status: 400 }
    );
  }

  // Rough byte size from base64 length.
  const approxBytes = Math.floor((parsed.base64.length * 3) / 4);
  if (approxBytes > MAX_BYTES) {
    return NextResponse.json(
      { error: "Image too large (max 8MB)." },
      { status: 413 }
    );
  }

  if (!/^image\/(png|jpe?g|webp)$/.test(parsed.mimeType)) {
    return NextResponse.json(
      { error: "Unsupported image type. Use JPG, PNG, or WebP." },
      { status: 415 }
    );
  }

  try {
    const adapter = getVisionAdapter();
    const prediction = await adapter.identify({
      imageBase64: parsed.base64,
      mimeType: parsed.mimeType,
    });

    const seed = hashString(parsed.base64.slice(0, 4096));
    const result = buildIdentifyResult(prediction, {
      // Uploads roll a fresh shiny chance each mint — re-uploading the same
      // pup *might* hit shiny, which is exactly the re-roll hook we want.
      shinyRoll: Math.random(),
      seed,
    });

    return NextResponse.json(
      { ...result, provider: adapter.name },
      { status: 200 }
    );
  } catch (err) {
    console.error("[identify] failed:", err);
    return NextResponse.json(
      { error: "Identification failed. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    provider: getVisionAdapter().name,
    confidenceThreshold: 80,
  });
}
