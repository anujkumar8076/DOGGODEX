"use client";

import { motion } from "framer-motion";

/**
 * App Router `template` — unlike `layout`, this re-mounts on every navigation,
 * so each route gets a fresh enter animation. We deliberately use a plain
 * mount-in animation (no AnimatePresence / no `mode="wait"`): wrapping the RSC
 * `children` in an AnimatePresence keyed by pathname is known to deadlock Next's
 * client-side navigation, which is exactly the bug that made Play/Dex/Battle
 * appear "broken" when clicked. This pattern always ends at opacity 1 and never
 * interferes with routing.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-[60vh] pb-24 md:pb-0"
    >
      {children}
    </motion.div>
  );
}
