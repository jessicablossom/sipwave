import { LOCALE_TO_BCP47 } from "@/lib/constants/locale";
import type { Locale } from "@/lib/types/locale";

export function getWeekdayLabel(date: Date, locale: Locale): string {
  return date.toLocaleDateString(LOCALE_TO_BCP47[locale], { weekday: "short" });
}
