"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DoodleDog } from "@/components/brand/DoodleDog";

export function EmptyKennel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="toy-panel relative mx-auto max-w-xl overflow-hidden p-10 text-center"
    >
      {/* empty doghouse vibe */}
      <div className="relative mx-auto mb-6 w-fit">
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="grid size-32 place-items-center rounded-3xl border-3 border-dashed border-outline bg-cream"
        >
          <DoodleDog hue={32} build="toy" variant="silhouette" className="p-4 opacity-60" />
        </motion.div>
        {/* zzz */}
        {["z", "z", "z"].map((z, i) => (
          <motion.span
            key={i}
            className="absolute right-0 top-0 font-display text-xl font-black text-ink/30"
            style={{ right: -8 - i * 10, top: -i * 14 }}
            animate={{ opacity: [0, 1, 0], y: [0, -8, -16] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
          >
            {z}
          </motion.span>
        ))}
      </div>

      <h2 className="font-display text-2xl font-extrabold">Your kennel is quiet…</h2>
      <p className="mx-auto mt-2 max-w-sm font-semibold text-ink/60">
        No good boys here yet. Upload your first dog, win the frisbee game, and
        this whole shelf fills up with figurines.
      </p>
      <Button asChild size="lg" className="mt-6">
        <Link href="/play">
          <Upload /> Collect your first dog
        </Link>
      </Button>
    </motion.div>
  );
}
