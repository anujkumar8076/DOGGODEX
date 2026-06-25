"use client";

import { useCallback, useEffect, useState } from "react";
import { CHANGE_EVENT, getSoundEnabled, setSoundEnabled } from "@/lib/storage";
import { sfx, type Sfx } from "@/lib/sound";

export function useSound() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(getSoundEnabled());
    const onChange = () => setEnabled(getSoundEnabled());
    window.addEventListener(CHANGE_EVENT, onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener(CHANGE_EVENT, onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  const toggle = useCallback(() => {
    const next = !getSoundEnabled();
    setSoundEnabled(next);
    setEnabled(next);
    if (next) sfx.play("click");
  }, []);

  const play = useCallback((name: Sfx) => sfx.play(name), []);

  return { enabled, toggle, play };
}
