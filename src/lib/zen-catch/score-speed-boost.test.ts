import { describe, expect, it } from "vitest";
import {
  ZEN_CATCH_SCORE_SPEED_MAX_MULTIPLIER,
  ZEN_CATCH_SCORE_SPEED_STEP,
  ZEN_CATCH_SCORE_SPEED_THRESHOLD,
  getZenCatchScoreSpeedMultiplier,
} from "./score-speed-boost";

describe("getZenCatchScoreSpeedMultiplier", () => {
  it("returns 1 below the threshold", () => {
    expect(getZenCatchScoreSpeedMultiplier(0)).toBe(1);
    expect(getZenCatchScoreSpeedMultiplier(59)).toBe(1);
  });

  it("ramps up from 60 points onward", () => {
    expect(getZenCatchScoreSpeedMultiplier(60)).toBeCloseTo(1 + ZEN_CATCH_SCORE_SPEED_STEP);
    expect(getZenCatchScoreSpeedMultiplier(80)).toBeGreaterThan(
      getZenCatchScoreSpeedMultiplier(60),
    );
  });

  it("caps at the configured maximum", () => {
    expect(getZenCatchScoreSpeedMultiplier(500)).toBe(
      ZEN_CATCH_SCORE_SPEED_MAX_MULTIPLIER,
    );
  });

  it("starts ramping exactly at the threshold", () => {
    expect(getZenCatchScoreSpeedMultiplier(ZEN_CATCH_SCORE_SPEED_THRESHOLD - 1)).toBe(1);
    expect(getZenCatchScoreSpeedMultiplier(ZEN_CATCH_SCORE_SPEED_THRESHOLD)).toBeGreaterThan(1);
  });
});
