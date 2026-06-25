"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CHANGE_EVENT,
  addCard as addCardStore,
  clearKennel as clearStore,
  getKennel,
  removeCard as removeStore,
} from "@/lib/storage";
import type { DogCard } from "@/lib/types";

/**
 * Live view of the kennel. Re-reads on our custom change event (same tab) and
 * the native storage event (other tabs), so every surface stays in sync.
 */
export function useKennel() {
  const [cards, setCards] = useState<DogCard[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const refresh = useCallback(() => setCards(getKennel()), []);

  useEffect(() => {
    refresh();
    setHydrated(true);
    const onChange = () => refresh();
    window.addEventListener(CHANGE_EVENT, onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener(CHANGE_EVENT, onChange);
      window.removeEventListener("storage", onChange);
    };
  }, [refresh]);

  const add = useCallback((card: DogCard) => setCards(addCardStore(card)), []);
  const remove = useCallback((id: string) => setCards(removeStore(id)), []);
  const clear = useCallback(() => {
    clearStore();
    setCards([]);
  }, []);

  return { cards, hydrated, add, remove, clear, refresh };
}
