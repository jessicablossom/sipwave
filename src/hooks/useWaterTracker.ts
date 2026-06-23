"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocale } from "@/contexts/LocaleContext";
import { getWeekDays } from "@/lib/dates";
import { formatDateKey } from "@/lib/dates";
import {
  addWaterEntry,
  getDayTotalMl,
  loadAppState,
  removeWaterEntry,
  resetAppState,
  saveAppState,
  setUserProfile,
} from "@/lib/storage";
import type { AppState, UserProfile, WaterEntry, WeekDaySummary } from "@/lib/types/water";

interface UseWaterTrackerResult {
  isReady: boolean;
  profile: UserProfile | null;
  todayTotalMl: number;
  todayEntries: WaterEntry[];
  weekDays: WeekDaySummary[];
  completeOnboarding: (profile: UserProfile) => void;
  addWater: (amountMl: number) => void;
  removeEntry: (entryId: string) => void;
  resetAll: () => void;
}

export function useWaterTracker(): UseWaterTrackerResult {
  const [state, setState] = useState<AppState | null>(null);
  const { locale } = useLocale();

  useEffect(() => {
    setState(loadAppState());
  }, []);

  const persist = useCallback((nextState: AppState) => {
    setState(nextState);
    saveAppState(nextState);
  }, []);

  const todayKey = formatDateKey(new Date());

  const todayTotalMl = useMemo(() => {
    if (!state) return 0;
    return getDayTotalMl(state, todayKey);
  }, [state, todayKey]);

  const todayEntries = useMemo(() => {
    if (!state) return [];
    return state.logs[todayKey]?.entries ?? [];
  }, [state, todayKey]);

  const weekDays = useMemo(() => {
    if (!state?.profile) return [];
    return getWeekDays(
      new Date(),
      (dateKey) => getDayTotalMl(state, dateKey),
      state.profile.dailyGoalMl,
      locale,
    );
  }, [state, locale]);

  const completeOnboarding = useCallback(
    (profile: UserProfile) => {
      const current = state ?? loadAppState();
      persist(setUserProfile(current, profile));
    },
    [persist, state],
  );

  const addWater = useCallback(
    (amountMl: number) => {
      const current = state ?? loadAppState();
      persist(addWaterEntry(current, amountMl));
    },
    [persist, state],
  );

  const removeEntry = useCallback(
    (entryId: string) => {
      const current = state ?? loadAppState();
      persist(removeWaterEntry(current, todayKey, entryId));
    },
    [persist, state, todayKey],
  );

  const resetAll = useCallback(() => {
    persist(resetAppState());
  }, [persist]);

  return {
    isReady: state !== null,
    profile: state?.profile ?? null,
    todayTotalMl,
    todayEntries,
    weekDays,
    completeOnboarding,
    addWater,
    removeEntry,
    resetAll,
  };
}
