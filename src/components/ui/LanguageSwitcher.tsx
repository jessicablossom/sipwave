"use client";

import { LOCALE_LABELS, LOCALE_NAMES, LOCALES } from "@/lib/constants/locale";
import { useLocale } from "@/contexts/LocaleContext";
import { GlassDropdown } from "@/components/ui/GlassDropdown";
import type { Locale } from "@/lib/types/locale";

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLocale();

  const options = LOCALES.map((option) => ({
    value: option,
    label: LOCALE_NAMES[option],
    shortLabel: LOCALE_LABELS[option],
  }));

  return (
    <GlassDropdown<Locale>
        value={locale}
        options={options}
        onChange={setLocale}
        ariaLabel={t.languageLabel}
        align="right"
      />
  );
}
