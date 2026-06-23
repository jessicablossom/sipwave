import { describe, expect, it } from "vitest";
import { getGoalStreak } from "./get-goal-streak";
import type { AppState } from "@/lib/types/water";

const profile = {
  dailyGoalMl: 2000,
  onboardedAt: "2026-01-01T00:00:00.000Z",
  setupMethod: "manual" as const,
};

function stateWithLogs(logs: AppState["logs"]): AppState {
  return { profile, logs };
}

describe("getGoalStreak", () => {
  it("returns 0 without profile", () => {
    expect(getGoalStreak({ profile: null, logs: {} }, new Date(2026, 5, 23))).toBe(0);
  });

  it("counts consecutive days ending today when today is met", () => {
    const state = stateWithLogs({
      "2026-06-21": {
        date: "2026-06-21",
        entries: [{ id: "1", amountMl: 2000, timestamp: "" }],
      },
      "2026-06-22": {
        date: "2026-06-22",
        entries: [{ id: "2", amountMl: 2100, timestamp: "" }],
      },
      "2026-06-23": {
        date: "2026-06-23",
        entries: [{ id: "3", amountMl: 2000, timestamp: "" }],
      },
    });

    expect(getGoalStreak(state, new Date(2026, 5, 23))).toBe(3);
  });

  it("excludes today when today is not met yet", () => {
    const state = stateWithLogs({
      "2026-06-21": {
        date: "2026-06-21",
        entries: [{ id: "1", amountMl: 2000, timestamp: "" }],
      },
      "2026-06-22": {
        date: "2026-06-22",
        entries: [{ id: "2", amountMl: 2000, timestamp: "" }],
      },
      "2026-06-23": {
        date: "2026-06-23",
        entries: [{ id: "3", amountMl: 500, timestamp: "" }],
      },
    });

    expect(getGoalStreak(state, new Date(2026, 5, 23))).toBe(2);
  });

  it("stops at the first day below goal", () => {
    const state = stateWithLogs({
      "2026-06-20": {
        date: "2026-06-20",
        entries: [{ id: "1", amountMl: 2000, timestamp: "" }],
      },
      "2026-06-21": {
        date: "2026-06-21",
        entries: [{ id: "2", amountMl: 1000, timestamp: "" }],
      },
      "2026-06-22": {
        date: "2026-06-22",
        entries: [{ id: "3", amountMl: 2000, timestamp: "" }],
      },
    });

    expect(getGoalStreak(state, new Date(2026, 5, 22))).toBe(1);
  });
});
