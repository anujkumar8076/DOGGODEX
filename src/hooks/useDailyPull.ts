"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CHANGE_EVENT,
  canClaimDaily,
  claimDaily,
  getDailyState,
} from "@/lib/storage";
import type { DailyPullState, DogCard } from "@/lib/types";

export function useDailyPull() {
  const [state, setState] = useState<DailyPullState>({
    lastClaim: null,
    streak: 0,
  });
  const [canClaim, setCanClaim] = useState(false);

  const refresh = useCallback(() => {
    setState(getDailyState());
    setCanClaim(canClaimDaily());
  }, []);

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

  const claim = useCallback((): DogCard | null => {
    const card = claimDaily();
    refresh();
    return card;
  }, [refresh]);

  return { ...state, canClaim, claim };
}
