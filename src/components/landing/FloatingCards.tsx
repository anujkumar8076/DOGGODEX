"use client";

import { motion } from "framer-motion";
import { DoodleDog } from "@/components/brand/DoodleDog";
import { PawIcon, BoneIcon, FrisbeeIcon } from "@/components/brand/icons";
import { cn } from "@/lib/utils";

interface FloatCard {
  hue: number;
  build: "toy" | "compact" | "sturdy" | "tall";
  tone: string;
  className: string;
  rotate: number;
  delay: number;
}

const CARDS: FloatCard[] = [
  {
    hue: 40,
    build: "sturdy",
    tone: "bg-rarity-legendary",
    className: "left-[2%] top-[18%] hidden sm:block",
    rotate: -8,
    delay: 0,
  },
  {
    hue: 210,
    build: "tall",
    tone: "bg-rarity-rare",
    className: "right-[3%] top-[12%] hidden sm:block",
    rotate: 7,
    delay: 0.8,
  },
  {
    hue: 28,
    build: "compact",
    tone: "bg-rarity-epic",
    className: "left-[8%] bottom-[8%] hidden lg:block",
    rotate: 6,
    delay: 1.4,
  },
  {
    hue: 320,
    build: "toy",
    tone: "bg-rarity-uncommon",
    className: "right-[7%] bottom-[6%] hidden lg:block",
    rotate: -6,
    delay: 0.4,
  },
];

const ICONS = [
  { I: PawIcon, className: "left-[18%] top-[8%]", delay: 0.2 },
  { I: BoneIcon, className: "right-[16%] bottom-[24%]", delay: 1.1 },
  { I: FrisbeeIcon, className: "left-[12%] top-[58%] hidden md:block", delay: 0.7 },
];

export function FloatingCards() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {CARDS.map((c, i) => (
        <motion.div
          key={i}
          className={cn("absolute", c.className)}
          initial={{ opacity: 0, scale: 0.6, rotate: c.rotate }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -16, 0],
            rotate: [c.rotate, c.rotate + 2, c.rotate],
          }}
          transition={{
            opacity: { duration: 0.6, delay: c.delay },
            scale: { type: "spring", stiffness: 120, delay: c.delay },
            y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: c.delay },
            rotate: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: c.delay },
          }}
        >
          <div
            className={cn(
              "w-24 rounded-2xl border-3 border-outline p-1.5 shadow-toy-lg lg:w-28",
              c.tone
            )}
          >
            <div className="grid aspect-[3/4] place-items-center rounded-xl border-3 border-outline bg-cream">
              <DoodleDog hue={c.hue} build={c.build} className="p-1.5" />
            </div>
          </div>
        </motion.div>
      ))}

      {ICONS.map(({ I, className, delay }, i) => (
        <motion.div
          key={`icon-${i}`}
          className={cn("absolute text-ink/15", className)}
          animate={{ y: [0, -12, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
        >
          <I className="size-12" />
        </motion.div>
      ))}
    </div>
  );
}
