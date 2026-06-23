import { describe, expect, it } from "vitest";
import { calculateDailyWaterGoal } from "./calculate-daily-goal";

describe("calculateDailyWaterGoal", () => {
  it("calculates goal for an average adult", () => {
    const goal = calculateDailyWaterGoal({
      weightKg: 70,
      heightCm: 170,
      age: 30,
    });

    expect(goal).toBe(2450);
  });

  it("uses higher ml/kg for children", () => {
    const childGoal = calculateDailyWaterGoal({
      weightKg: 40,
      heightCm: 140,
      age: 10,
    });

    expect(childGoal).toBe(1600);
  });

  it("uses lower ml/kg for seniors", () => {
    const seniorGoal = calculateDailyWaterGoal({
      weightKg: 70,
      heightCm: 170,
      age: 70,
    });

    expect(seniorGoal).toBe(2100);
  });

  it("rounds to nearest 50ml", () => {
    const goal = calculateDailyWaterGoal({
      weightKg: 63,
      heightCm: 165,
      age: 28,
    });

    expect(goal % 50).toBe(0);
  });

  it("throws for invalid metrics", () => {
    expect(() =>
      calculateDailyWaterGoal({ weightKg: 0, heightCm: 170, age: 30 }),
    ).toThrow();
  });
});
