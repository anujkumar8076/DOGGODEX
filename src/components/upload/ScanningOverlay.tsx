"use client";

import * as React from "react";
import { motion } from "framer-motion";

const MESSAGES = [
  "Sniffing out the breed…",
  "Measuring floof density…",
  "Consulting the Good Boy Almanac…",
  "Cross-checking 23 breeds…",
  "Calibrating the cuteness sensor…",
  "Reticulating splines… and tails…",
];

/**
 * The "magical" loading state shown over the uploaded photo while the model
 * thinks. Animated scan line, grid sweep, and rotating flavour text.
 */
export function ScanningOverlay({ image }: { image: string }) {
  const [msg, setMsg] = React.useState(0);

  React.useEffect(() => {
    const id = setInterval(() => setMsg((m) => (m + 1) % MESSAGES.length), 1100);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="w-full max-w-md">
      <div className="relative aspect-square overflow-hidden rounded-toy border-3 border-outline bg-ink shadow-toy">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-70 saturate-150"
        />
        {/* tint */}
        <div className="absolute inset-0 bg-sky/25 mix-blend-screen" />

        {/* scanner grid */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(#5B8DEF55 1px, transparent 1px), linear-gradient(90deg, #5B8DEF55 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />

        {/* scan line */}
        <div className="absolute inset-x-0 top-0 h-[14%] animate-scan-line bg-gradient-to-b from-sky/0 via-sky/60 to-sky/0 shadow-[0_0_24px_6px_rgba(91,141,239,0.7)]" />

        {/* targeting corners */}
        {[
          "left-3 top-3 border-l-4 border-t-4",
          "right-3 top-3 border-r-4 border-t-4",
          "left-3 bottom-3 border-l-4 border-b-4",
          "right-3 bottom-3 border-r-4 border-b-4",
        ].map((c) => (
          <span key={c} className={`absolute size-8 border-amber ${c}`} />
        ))}

        {/* pulsing reticle */}
        <motion.div
          className="absolute left-1/2 top-1/2 size-28 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-amber"
          animate={{ scale: [0.85, 1.15, 0.85], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        <span className="size-3 animate-bounce rounded-full bg-amber [animation-delay:-0.2s]" />
        <span className="size-3 animate-bounce rounded-full bg-sky" />
        <span className="size-3 animate-bounce rounded-full bg-rarity-epic [animation-delay:0.2s]" />
      </div>

      <motion.p
        key={msg}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-3 text-center font-display text-lg font-bold text-ink"
      >
        {MESSAGES[msg]}
      </motion.p>
    </div>
  );
}
