"use client";

import { useEffect, useState } from "react";

/** True only after first client paint — guards localStorage-driven UI from
 *  hydration mismatches. */
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
