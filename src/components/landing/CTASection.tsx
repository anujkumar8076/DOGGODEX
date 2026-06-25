"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DoodleDog } from "@/components/brand/DoodleDog";

export function CTASection() {
  return (
    <section className="container py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-toy border-5 border-outline bg-amber-card p-10 text-center shadow-toy-xl sm:p-16"
      >
        {/* dotted texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(34,34,34,0.4) 1px, transparent 0)",
            backgroundSize: "16px 16px",
          }}
        />
        <div className="absolute -left-4 -top-4 hidden size-24 -rotate-12 sm:block">
          <DoodleDog hue={20} build="toy" />
        </div>
        <div className="absolute -bottom-5 -right-3 hidden size-28 rotate-12 sm:block">
          <DoodleDog hue={210} build="tall" />
        </div>

        <div className="relative">
          <h2 className="font-display text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
            Your kennel is waiting.
          </h2>
          <p className="mx-auto mt-3 max-w-md font-semibold text-ink/75">
            Free, no account needed, and your collection saves right here in your
            browser. Go catch &apos;em all.
          </p>
          <Button asChild size="xl" variant="cream" className="mt-8">
            <Link href="/play">
              <Upload /> Start Collecting
            </Link>
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
