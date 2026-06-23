import { describe, expect, it } from "vitest";
import { formatDateKey, parseDateKey } from "./format-date-key";

describe("formatDateKey", () => {
  it("formats dates as YYYY-MM-DD", () => {
    expect(formatDateKey(new Date(2026, 5, 23))).toBe("2026-06-23");
  });

  it("pads month and day", () => {
    expect(formatDateKey(new Date(2026, 0, 5))).toBe("2026-01-05");
  });
});

describe("parseDateKey", () => {
  it("parses date keys back to local dates", () => {
    const date = parseDateKey("2026-06-23");
    expect(date.getFullYear()).toBe(2026);
    expect(date.getMonth()).toBe(5);
    expect(date.getDate()).toBe(23);
  });
});
