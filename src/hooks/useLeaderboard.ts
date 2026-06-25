"use client";

import { useCallback, useEffect, useState } from "react";
import { CHANGE_EVENT, addScore, getLeaderboard } from "@/lib/storage";
import type { LeaderboardEntry } from "@/lib/types";

export function useLeaderboard() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);

  const refresh = useCallback(() => setEntries(getLeaderboard()), []);

  useEffect(() => {
    refresh();
    const onChange = () => refresh();
    window.addEventListener(CHANGE_EVENT, onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener(CHANGE_EVENT, onChange);
      window.removeEventListener("storage", onChange);
    };
  }, [refresh]);

  const submit = useCallback((entry: LeaderboardEntry) => {
    setEntries(addScore(entry));
  }, []);

  return { entries, submit };
}
