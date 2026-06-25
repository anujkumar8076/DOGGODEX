"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Upload } from "lucide-react";
import { Wordmark } from "@/components/brand/Wordmark";
import { Button } from "@/components/ui/button";
import { FloatingCards } from "./FloatingCards";

const fade = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-10 pt-12 sm:pt-20">
      <FloatingCards />

      <div className="container relative z-10 flex flex-col items-center text-center">
        <motion.span
          custom={0}
          variants={fade}
          initial="hidden"
          animate="show"
          className="chip mb-6 bg-white"
        >
          🐶 No sign-up · plays right in your browser
        </motion.span>

        <motion.div custom={1} variants={fade} initial="hidden" animate="show">
          <Wordmark
            as="h1"
            className="text-6xl leading-[0.9] sm:text-8xl md:text-9xl"
          />
        </motion.div>

        <motion.p
          custom={2}
          variants={fade}
          initial="hidden"
          animate="show"
          className="mt-5 font-display text-xl font-bold text-ink sm:text-2xl"
        >
          Every good boy deserves a card.
        </motion.p>

        <motion.p
          custom={3}
          variants={fade}
          initial="hidden"
          animate="show"
          className="mt-4 max-w-md text-pretty text-base font-semibold text-ink/65 sm:text-lg"
        >
          Upload a dog photo. Discover its breed. Unlock collectible dog cards —
          then play to add figurines to your kennel.
        </motion.p>

        <motion.div
          custom={4}
          variants={fade}
          initial="hidden"
          animate="show"
          className="mt-8 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Button asChild size="xl">
            <Link href="/play">
              <Upload /> Start Collecting
            </Link>
          </Button>
          <Button asChild size="xl" variant="cream">
            <Link href="/kennel?demo=1">
              View Demo Kennel <ArrowRight />
            </Link>
          </Button>
        </motion.div>

        <motion.p
          custom={5}
          variants={fade}
          initial="hidden"
          animate="show"
          className="mt-6 font-pixel text-[0.6rem] uppercase tracking-widest text-ink/40"
        >
          24 breeds · shiny variants · mystery mutts
        </motion.p>
      </div>
    </section>
  );
}
