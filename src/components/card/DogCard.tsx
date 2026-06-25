"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Sparkles } from "lucide-react";
import { DoodleDog } from "@/components/brand/DoodleDog";
import { Badge } from "@/components/ui/badge";
import { rarityMeta } from "@/lib/rarity";
import type { DogCard as DogCardType, IdentifyResult, Rarity } from "@/lib/types";
import { cn } from "@/lib/utils";

type CardData = IdentifyResult | DogCardType;

const FRAME: Record<Rarity, string> = {
  Common: "from-[#EEE1C2] via-[#D9C49A] to-[#C2A875]",
  Uncommon: "from-[#BCEFCF] via-[#6FD0A0] to-[#3FAE7E]",
  Rare: "from-[#C6D9FC] via-[#7FA6F3] to-[#4E7AE0]",
  Epic: "from-[#E6CDF7] via-[#BE8DE8] to-[#9A5FD6]",
  Legendary: "from-[#F7D88C] via-[#E89F3D] to-[#C97F22]",
  Mystery: "from-[#6E5FB0] via-[#42386F] to-[#241F45]",
};

const DARK_FRAME: Rarity[] = ["Mystery", "Epic", "Rare"];

interface DogCardProps {
  card: CardData;
  interactive?: boolean;
  className?: string;
}

function hasImage(card: CardData): card is DogCardType {
  return "image" in card && typeof card.image === "string" && card.image.startsWith("data:");
}

export const DogCard = React.forwardRef<HTMLDivElement, DogCardProps>(
  function DogCard({ card, interactive = true, className }, ref) {
    const rm = rarityMeta(card.rarity);
    const dark = DARK_FRAME.includes(card.rarity) || card.shiny;
    const textBase = dark ? "text-cream" : "text-ink";

    // 3D tilt
    const mx = useMotionValue(0.5);
    const my = useMotionValue(0.5);
    const rotateX = useSpring(useTransform(my, [0, 1], [9, -9]), {
      stiffness: 220,
      damping: 18,
    });
    const rotateY = useSpring(useTransform(mx, [0, 1], [-9, 9]), {
      stiffness: 220,
      damping: 18,
    });

    const cardElRef = React.useRef<HTMLDivElement | null>(null);

    const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!interactive || e.pointerType === "touch") return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      mx.set(px);
      my.set(py);
      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
    };

    const onLeave = () => {
      mx.set(0.5);
      my.set(0.5);
    };

    return (
      <motion.div
        ref={(node) => {
          cardElRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={interactive ? { rotateX, rotateY, transformPerspective: 1000 } : undefined}
        className={cn(
          "group relative aspect-[3/4.15] w-full max-w-[20rem] select-none rounded-toy border-5 border-outline shadow-toy-lg",
          "bg-gradient-to-br p-3",
          FRAME[card.rarity],
          className
        )}
      >
        {/* Shiny holo foil overlay (follows pointer) */}
        {card.shiny && (
          <div
            data-no-export="true"
            className="holo-foil pointer-events-none absolute inset-0 rounded-[1.1rem] opacity-60"
          />
        )}

        {/* Glossy top sheen */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/3 rounded-t-[1.1rem] bg-gradient-to-b from-white/40 to-transparent" />

        {/* Animated shine sweep (excluded from PNG export) */}
        <div
          data-no-export="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[1.1rem]"
        >
          <div className="absolute -inset-y-4 left-0 w-1/3 -skew-x-12 bg-white/30 blur-md opacity-0 group-hover:animate-shine-sweep group-hover:opacity-100" />
        </div>

        {/* Power score badge */}
        <div className="absolute -right-3 -top-3 z-20 grid size-16 place-items-center rounded-full border-5 border-outline bg-cream shadow-toy-sm rotate-6">
          <div className="text-center leading-none">
            <div className="font-pixel text-[0.5rem] text-ink/60">PWR</div>
            <div className="font-display text-2xl font-extrabold tabular-nums text-ink">
              {card.score}
            </div>
          </div>
        </div>

        {/* Inner content */}
        <div className="relative z-10 flex h-full flex-col">
          {/* Header */}
          <div className="flex items-start justify-between gap-2 pr-12">
            <div>
              <h3
                className={cn(
                  "font-display text-[1.35rem] font-extrabold leading-tight tracking-tight",
                  textBase
                )}
              >
                {card.breed}
              </h3>
              <p className={cn("text-sm font-bold", dark ? "text-cream/80" : "text-ink/70")}>
                {card.temperament}
              </p>
            </div>
          </div>

          {/* Image window */}
          <div className="relative mt-2 flex-1 overflow-hidden rounded-2xl border-3 border-outline bg-cream shadow-[inset_0_2px_0_rgba(255,255,255,0.6)]">
            {/* dotted backdrop */}
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, rgba(34,34,34,0.18) 1px, transparent 0)",
                backgroundSize: "12px 12px",
              }}
            />
            {hasImage(card) ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={card.image}
                alt={card.breed}
                className="absolute inset-0 h-full w-full object-cover"
                draggable={false}
              />
            ) : (
              <div className="absolute inset-0 grid place-items-center p-3">
                <DoodleDog
                  hue={card.hue}
                  build={card.build}
                  variant={card.isMystery ? "silhouette" : "full"}
                  className="animate-bob-tilt drop-shadow-[3px_3px_0_rgba(34,34,34,0.15)]"
                />
              </div>
            )}

            {card.isMystery && (
              <div className="absolute inset-0 grid place-items-center bg-rarity-mystery/15">
                <span className="font-display text-7xl font-black text-rarity-mystery drop-shadow-[3px_3px_0_#222]">
                  ?
                </span>
              </div>
            )}

            {/* Rarity + shiny ribbon */}
            <div className="absolute bottom-2 left-2 flex flex-wrap gap-1.5">
              <Badge className={rm.badgeClass}>
                <span>{rm.emoji}</span>
                {card.rarity}
              </Badge>
              {card.shiny && (
                <Badge className="bg-shiny text-ink [background-size:200%] animate-shimmer-text">
                  <Sparkles className="size-3" strokeWidth={3} /> Shiny
                </Badge>
              )}
            </div>
          </div>

          {/* Lore ticket */}
          <div className="mt-2 rounded-xl border-3 border-outline bg-cream/95 px-3 py-2">
            <p className="font-pixel text-[0.5rem] uppercase tracking-widest text-ink/50">
              Dex Entry
            </p>
            <p className="mt-0.5 line-clamp-3 text-[0.78rem] font-semibold leading-snug text-ink/85">
              {card.lore}
            </p>
            <div className="mt-1.5 flex items-center justify-between text-[0.62rem] font-bold text-ink/50">
              <span>CONFIDENCE {card.confidence}%</span>
              <span className="font-pixel">DOGGODEX</span>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }
);
