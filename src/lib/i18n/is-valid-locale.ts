import { LOCALES } from "@/lib/constants/locale";
import type { Locale } from "@/lib/types/locale";

export function isValidLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}
