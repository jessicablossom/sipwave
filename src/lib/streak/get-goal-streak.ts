import { formatDateKey, parseDateKey } from "@/lib/dates";
import { getDayTotalMl } from "@/lib/storage/water-storage";
import type { AppState } from "@/lib/types/water";

function addDays(dateKey: string, delta: number): string {
  const date = parseDateKey(dateKey);
  date.setDate(date.getDate() + delta);
  return formatDateKey(date);
}

export function getGoalStreak(
  state: AppState,
  referenceDate: Date = new Date(),
): number {
  if (!state.profile) {
    return 0;
  }

  const goalMl = state.profile.dailyGoalMl;
  let cursorKey = formatDateKey(referenceDate);
  const todayTotal = getDayTotalMl(state, cursorKey);
  const todayMet = todayTotal >= goalMl;

  if (!todayMet) {
    cursorKey = addDays(cursorKey, -1);
  }

  let streak = 0;

  while (true) {
    const total = getDayTotalMl(state, cursorKey);
    if (total < goalMl) {
      break;
    }

    streak += 1;
    cursorKey = addDays(cursorKey, -1);
  }

  return streak;
}
