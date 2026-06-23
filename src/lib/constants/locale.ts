import type { Locale } from "@/lib/types/locale";

export const LOCALES = ["es", "en", "it"] as const satisfies readonly Locale[];

export const DEFAULT_LOCALE: Locale = "es";

export const LOCALE_STORAGE_KEY = "sipwave-locale-v1";

export const LOCALE_LABELS: Record<Locale, string> = {
  es: "ES",
  en: "EN",
  it: "IT",
};

export const LOCALE_NAMES: Record<Locale, string> = {
  es: "Español",
  en: "English",
  it: "Italiano",
};

export const LOCALE_TO_BCP47: Record<Locale, string> = {
  es: "es-ES",
  en: "en-US",
  it: "it-IT",
};
