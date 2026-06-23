import { describe, expect, it } from "vitest";
import {
  STEPPER_DEFAULT_ML,
  STEPPER_MAX_ML,
  STEPPER_MIN_ML,
} from "@/lib/constants/water";
import {
  clampStepperAmount,
  readStoredStepperAmount,
  stepStepperAmount,
} from "./step-stepper-amount";

describe("clampStepperAmount", () => {
  it("clamps values to the stepper range", () => {
    expect(clampStepperAmount(STEPPER_MIN_ML - 1)).toBe(STEPPER_MIN_ML);
    expect(clampStepperAmount(STEPPER_MAX_ML + 100)).toBe(STEPPER_MAX_ML);
    expect(clampStepperAmount(250)).toBe(250);
  });
});

describe("stepStepperAmount", () => {
  it("increments and decrements by 50 ml", () => {
    expect(stepStepperAmount(250, 1)).toBe(300);
    expect(stepStepperAmount(250, -1)).toBe(200);
  });

  it("does not go below the minimum", () => {
    expect(stepStepperAmount(STEPPER_MIN_ML, -1)).toBe(STEPPER_MIN_ML);
  });

  it("does not exceed the maximum", () => {
    expect(stepStepperAmount(STEPPER_MAX_ML, 1)).toBe(STEPPER_MAX_ML);
  });
});

describe("readStoredStepperAmount", () => {
  it("returns fallback for empty or invalid values", () => {
    expect(readStoredStepperAmount(null, STEPPER_DEFAULT_ML)).toBe(
      STEPPER_DEFAULT_ML,
    );
    expect(readStoredStepperAmount("not-a-number", STEPPER_DEFAULT_ML)).toBe(
      STEPPER_DEFAULT_ML,
    );
  });

  it("clamps stored values into range", () => {
    expect(readStoredStepperAmount("5000", STEPPER_DEFAULT_ML)).toBe(
      STEPPER_MAX_ML,
    );
  });
});
