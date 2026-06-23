import { describe, expect, it } from "vitest";
import { getWaterProgress } from "./get-water-progress";

describe("getWaterProgress", () => {
  it("calculates partial progress below goal", () => {
    expect(getWaterProgress(1000, 2000)).toEqual({
      goalProgress: 0.5,
      overflowMl: 0,
      overflowProgress: 0,
      displayPercent: 50,
      isGoalMet: false,
      isOverGoal: false,
    });
  });

  it("marks goal as met at exactly the target", () => {
    expect(getWaterProgress(2000, 2000)).toEqual({
      goalProgress: 1,
      overflowMl: 0,
      overflowProgress: 0,
      displayPercent: 100,
      isGoalMet: true,
      isOverGoal: false,
    });
  });

  it("tracks overflow when total exceeds the goal", () => {
    expect(getWaterProgress(2500, 2000)).toEqual({
      goalProgress: 1,
      overflowMl: 500,
      overflowProgress: 0.25,
      displayPercent: 125,
      isGoalMet: true,
      isOverGoal: true,
    });
  });

  it("caps overflow ring progress at a full lap", () => {
    expect(getWaterProgress(5000, 2000).overflowProgress).toBe(1);
  });

  it("handles invalid goal safely", () => {
    expect(getWaterProgress(500, 0).displayPercent).toBe(0);
  });
});
