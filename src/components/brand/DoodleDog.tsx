import * as React from "react";
import { cn } from "@/lib/utils";
import type { BreedEntry } from "@/lib/types";

type Build = BreedEntry["build"];

interface DoodleDogProps extends React.SVGProps<SVGSVGElement> {
  hue?: number;
  build?: Build;
  variant?: "full" | "silhouette";
  className?: string;
}

/**
 * A procedurally-coloured cartoon puppy drawn entirely in SVG. One little
 * character, infinite breeds — `hue` recolours it and `build` swaps the ears,
 * so the whole product ships without a single raster asset. Thick ink outlines
 * keep it on-brand with the toy aesthetic.
 */
export function DoodleDog({
  hue = 35,
  build = "sturdy",
  variant = "full",
  className,
  ...rest
}: DoodleDogProps) {
  const isSil = variant === "silhouette";
  const body = isSil ? "#cdbfa6" : `hsl(${hue} 58% 64%)`;
  const shade = isSil ? "#b6a684" : `hsl(${hue} 52% 50%)`;
  const face = isSil ? "#cdbfa6" : `hsl(${hue} 72% 84%)`;
  const ink = "#222222";

  return (
    <svg
      viewBox="0 0 200 210"
      role="img"
      aria-label={isSil ? "Undiscovered dog" : "Cartoon dog"}
      className={cn("h-full w-full", className)}
      {...rest}
    >
      <g
        stroke={ink}
        strokeWidth={5}
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {/* tail */}
        <path
          d="M150 150 q34 -6 30 -34 q-2 -16 -16 -16 q12 18 -6 28 q-12 8 -20 10 Z"
          fill={shade}
        />
        {/* body */}
        <ellipse cx="100" cy="158" rx="50" ry="46" fill={body} />
        {/* belly */}
        <ellipse cx="100" cy="170" rx="28" ry="28" fill={face} stroke="none" />
        {/* front paws */}
        <ellipse cx="80" cy="196" rx="15" ry="11" fill={body} />
        <ellipse cx="120" cy="196" rx="15" ry="11" fill={body} />

        {/* ears (behind head) */}
        <Ears build={build} color={shade} />

        {/* head */}
        <circle cx="100" cy="86" r="47" fill={body} />
        {/* muzzle */}
        <ellipse cx="100" cy="104" rx="31" ry="23" fill={face} />

        {!isSil && (
          <>
            {/* eyes */}
            <circle cx="83" cy="80" r="7" fill={ink} stroke="none" />
            <circle cx="117" cy="80" r="7" fill={ink} stroke="none" />
            <circle cx="85.5" cy="77.5" r="2.4" fill="#fff" stroke="none" />
            <circle cx="119.5" cy="77.5" r="2.4" fill="#fff" stroke="none" />
            {/* nose */}
            <ellipse cx="100" cy="96" rx="9" ry="7" fill={ink} stroke="none" />
            <ellipse cx="97" cy="94" rx="2.6" ry="2" fill="#fff" stroke="none" />
            {/* smile */}
            <path
              d="M100 103 q0 9 -10 11 M100 103 q0 9 10 11"
              fill="none"
              strokeWidth={4}
            />
            {/* tongue */}
            <path
              d="M94 113 q6 12 12 0 Z"
              fill="#E86A6A"
              strokeWidth={3.5}
            />
            {/* cheeks */}
            <circle cx="70" cy="100" r="6" fill="#ffffff55" stroke="none" />
            <circle cx="130" cy="100" r="6" fill="#ffffff55" stroke="none" />
          </>
        )}

        {isSil && (
          <text
            x="100"
            y="98"
            textAnchor="middle"
            fontSize="56"
            fontWeight="900"
            fill="#8c7d5e"
            stroke="none"
            fontFamily="var(--font-display), sans-serif"
          >
            ?
          </text>
        )}
      </g>
    </svg>
  );
}

function Ears({ build, color }: { build: Build; color: string }) {
  const ink = "#222222";
  switch (build) {
    case "toy":
      return (
        <>
          <circle cx="62" cy="56" r="20" fill={color} />
          <circle cx="138" cy="56" r="20" fill={color} />
        </>
      );
    case "compact":
      return (
        <>
          <path d="M58 40 L44 86 L82 70 Z" fill={color} />
          <path d="M142 40 L156 86 L118 70 Z" fill={color} />
        </>
      );
    case "tall":
      return (
        <>
          <path d="M62 16 L46 84 L86 66 Z" fill={color} />
          <path d="M138 16 L154 84 L114 66 Z" fill={color} />
        </>
      );
    case "sturdy":
    default:
      return (
        <>
          <ellipse
            cx="58"
            cy="74"
            rx="18"
            ry="36"
            fill={color}
            transform="rotate(-22 58 74)"
            stroke={ink}
          />
          <ellipse
            cx="142"
            cy="74"
            rx="18"
            ry="36"
            fill={color}
            transform="rotate(22 142 74)"
            stroke={ink}
          />
        </>
      );
  }
}
