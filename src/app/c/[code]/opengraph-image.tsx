import { ImageResponse } from "next/og";
import { decodeCard } from "@/lib/share";
import { RARITY_HEX } from "@/lib/rarity";

export const runtime = "nodejs";
export const alt = "A DoggoDex collectible card";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#222222";
const CREAM = "#F8F4EA";

export default async function Image({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const card = decodeCard(code);

  if (!card) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: CREAM,
            fontSize: 64,
            fontWeight: 800,
            color: INK,
          }}
        >
          🐶 DoggoDex
        </div>
      ),
      size
    );
  }

  const rar = RARITY_HEX[card.rarity];
  const cardInk = rar.ink ? INK : "#FFFFFF";
  const bodyA = `hsl(${card.hue} 58% 64%)`;
  const bodyB = `hsl(${card.hue} 52% 50%)`;
  const face = `hsl(${card.hue} 72% 84%)`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 48,
          background: CREAM,
          backgroundImage:
            "radial-gradient(circle at 25px 25px, rgba(34,34,34,0.06) 2px, transparent 0)",
          backgroundSize: "50px 50px",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "100%",
            borderRadius: 36,
            border: `8px solid ${INK}`,
            overflow: "hidden",
            background: "#FFFFFF",
            boxShadow: `16px 16px 0 ${INK}`,
          }}
        >
          {/* Left: the card */}
          <div
            style={{
              width: 430,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: 36,
              borderRight: `8px solid ${INK}`,
              backgroundImage: `linear-gradient(150deg, ${rar.from}, ${rar.to})`,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 46, fontWeight: 800, color: cardInk, lineHeight: 1.05 }}>
                {card.breed}
              </div>
              <div style={{ fontSize: 26, fontWeight: 700, color: cardInk, opacity: 0.85, marginTop: 4 }}>
                {card.temperament}
              </div>
            </div>

            {/* dog illustration */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: CREAM,
                border: `6px solid ${INK}`,
                borderRadius: 28,
                height: 240,
                margin: "14px 0",
              }}
            >
              <svg width="220" height="220" viewBox="0 0 200 210">
                <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
                  <ellipse cx="58" cy="74" rx="18" ry="36" fill={bodyB} transform="rotate(-22 58 74)" />
                  <ellipse cx="142" cy="74" rx="18" ry="36" fill={bodyB} transform="rotate(22 142 74)" />
                  <ellipse cx="100" cy="158" rx="50" ry="46" fill={bodyA} />
                  <ellipse cx="100" cy="170" rx="28" ry="28" fill={face} stroke="none" />
                  <circle cx="100" cy="86" r="47" fill={bodyA} />
                  <ellipse cx="100" cy="104" rx="31" ry="23" fill={face} />
                  {card.isMystery ? (
                    <text x="100" y="100" textAnchor="middle" fontSize="60" fontWeight="900" fill={INK} stroke="none">?</text>
                  ) : (
                    <g>
                      <circle cx="83" cy="80" r="7" fill={INK} stroke="none" />
                      <circle cx="117" cy="80" r="7" fill={INK} stroke="none" />
                      <ellipse cx="100" cy="96" rx="9" ry="7" fill={INK} stroke="none" />
                    </g>
                  )}
                </g>
              </svg>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div
                style={{
                  display: "flex",
                  fontSize: 24,
                  fontWeight: 800,
                  color: cardInk,
                  border: `5px solid ${INK}`,
                  borderRadius: 999,
                  padding: "4px 18px",
                  background: "rgba(255,255,255,0.35)",
                }}
              >
                {card.rarity.toUpperCase()}
                {card.shiny ? " ✨" : ""}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 84,
                  height: 84,
                  borderRadius: 999,
                  border: `6px solid ${INK}`,
                  background: CREAM,
                  fontSize: 34,
                  fontWeight: 800,
                  color: INK,
                }}
              >
                {card.score}
              </div>
            </div>
          </div>

          {/* Right: brand + CTA */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: 56,
            }}
          >
            <div style={{ display: "flex", fontSize: 76, fontWeight: 800, letterSpacing: -2 }}>
              <span style={{ color: INK }}>DOGGO</span>
              <span style={{ color: "#E89F3D" }}>DEX</span>
            </div>
            <div style={{ fontSize: 30, fontWeight: 700, color: INK, marginTop: 12 }}>
              Every good boy deserves a card.
            </div>
            <div style={{ fontSize: 26, fontWeight: 700, color: "#555", marginTop: 28 }}>
              {card.isMystery
                ? "A wild Mystery Mutt appeared —"
                : `Someone caught a ${card.rarity} ${card.breed} —`}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 16,
                fontSize: 30,
                fontWeight: 800,
                color: INK,
                background: "#E89F3D",
                border: `6px solid ${INK}`,
                borderRadius: 999,
                padding: "12px 28px",
                alignSelf: "flex-start",
                boxShadow: `6px 6px 0 ${INK}`,
              }}
            >
              🏠 Adopt this one →
            </div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
