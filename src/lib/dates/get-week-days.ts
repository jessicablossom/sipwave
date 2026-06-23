import { formatDateKey } from "./format-date-key";
import { getWeekdayLabel } from "@/lib/i18n/get-weekday-label";
import type { Locale } from "@/lib/types/locale";
import type { WeekDaySummary } from "@/lib/types/water";

function startOfWeek(date: Date): Date {
  const result = new Date(date);
  const day = result.getDay();
  result.setDate(result.getDate() - day);
  result.setHours(0, 0, 0, 0);
  return result;
}

export function getWeekDays(
  referenceDate: Date,
  getTotalForDate: (dateKey: string) => number,
  goalMl: number,
  locale: Locale,
): WeekDaySummary[] {
  const todayKey = formatDateKey(referenceDate);
  const weekStart = startOfWeek(referenceDate);

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + index);
    const dateKey = formatDateKey(date);
    const totalMl = getTotalForDate(dateKey);
    const isFuture = dateKey > todayKey;

    return {
      date: dateKey,
      label: getWeekdayLabel(date, locale),
      totalMl: isFuture ? 0 : totalMl,
      goalMl,
      goalMet: !isFuture && totalMl >= goalMl,
      isToday: dateKey === todayKey,
      isFuture,
    };
  });
}
