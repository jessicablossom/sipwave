import { describe, expect, it } from "vitest";
import { formatMessage } from "./format-message";
import { getWeekdayLabel } from "./get-weekday-label";
import { isValidLocale } from "./is-valid-locale";
import { getTranslations, TRANSLATIONS } from "./translations";

describe("formatMessage", () => {
  it("replaces placeholders with values", () => {
    expect(
      formatMessage("Enter a value between {min} and {max} ml", {
        min: 1500,
        max: 4000,
      }),
    ).toBe("Enter a value between 1500 and 4000 ml");
  });
});

describe("isValidLocale", () => {
  it("accepts supported locales", () => {
    expect(isValidLocale("es")).toBe(true);
    expect(isValidLocale("en")).toBe(true);
    expect(isValidLocale("it")).toBe(true);
  });

  it("rejects unsupported locales", () => {
    expect(isValidLocale("fr")).toBe(false);
    expect(isValidLocale("")).toBe(false);
  });
});

describe("getTranslations", () => {
  it("returns a dictionary for each locale", () => {
    for (const locale of ["es", "en", "it"] as const) {
      expect(getTranslations(locale).appName).toBe("SipWave");
    }
  });

  it("keeps all locales in sync with the same keys", () => {
    const esKeys = Object.keys(TRANSLATIONS.es).sort();
    for (const locale of ["en", "it"] as const) {
      expect(Object.keys(TRANSLATIONS[locale]).sort()).toEqual(esKeys);
    }
  });
});

describe("getWeekdayLabel", () => {
  it("returns localized weekday labels", () => {
    const monday = new Date(2026, 5, 22);

    expect(getWeekdayLabel(monday, "es")).toMatch(/lun/i);
    expect(getWeekdayLabel(monday, "en")).toMatch(/mon/i);
    expect(getWeekdayLabel(monday, "it")).toMatch(/lun/i);
  });
});
