import { STREAK_UNLOCK_DAYS, ZEN_CATCH_UNLOCKED_KEY } from "./constants";
import { getGoalStreak } from "./get-goal-streak";
import type { AppState } from "@/lib/types/water";

export function isZenCatchUnlockedByStreak(state: AppState, now = new Date()): boolean {
  return getGoalStreak(state, now) >= STREAK_UNLOCK_DAYS;
}

export function readZenCatchUnlockedFlag(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  return localStorage.getItem(ZEN_CATCH_UNLOCKED_KEY) === "1";
}

export function persistZenCatchUnlockedFlag(): void {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.setItem(ZEN_CATCH_UNLOCKED_KEY, "1");
}

export function isZenCatchAvailable(
  state: AppState,
  options?: { now?: Date },
): boolean {
  if (readZenCatchUnlockedFlag()) {
    return true;
  }

  if (isZenCatchUnlockedByStreak(state, options?.now)) {
    return true;
  }

  return false;
}

export function syncZenCatchUnlock(state: AppState, now = new Date()): boolean {
  const unlocked =
    readZenCatchUnlockedFlag() || isZenCatchUnlockedByStreak(state, now);

  if (unlocked) {
    persistZenCatchUnlockedFlag();
  }

  return unlocked;
}
