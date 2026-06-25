"use client";

import { motion } from "framer-motion";
import { Gamepad2, ScanLine, Upload } from "lucide-react";

const STEPS = [
  {
    icon: Upload,
    title: "Upload a photo",
    body: "Drag in any dog pic — yours, a friend's, a very good stranger's. JPG, PNG or WebP.",
    tone: "bg-amber",
  },
  {
    icon: ScanLine,
    title: "Discover the breed",
    body: "Our scanner names the breed, rarity and power score. Low confidence? It's a Mystery Mutt.",
    tone: "bg-sky text-white",
  },
  {
    icon: Gamepad2,
    title: "Catch & collect",
    body: "Win the frisbee mini-game to unlock the figurine and shelve it in your kennel forever.",
    tone: "bg-rarity-epic text-white",
  },
];

export function HowItWorks() {
  return (
    <section className="container py-16">
      <div className="mb-10 text-center">
        <span className="eyebrow">how it works</span>
        <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
          Three taps to a new good boy
        </h2>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className="toy-panel relative p-6"
            >
              <span className="absolute right-4 top-4 font-pixel text-2xl text-ink/10">
                0{i + 1}
              </span>
              <div
                className={`grid size-14 place-items-center rounded-2xl border-3 border-outline shadow-toy-sm ${s.tone}`}
              >
                <Icon className="size-7" strokeWidth={2.4} />
              </div>
              <h3 className="mt-4 font-display text-xl font-extrabold">{s.title}</h3>
              <p className="mt-2 text-sm font-semibold text-ink/65">{s.body}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
