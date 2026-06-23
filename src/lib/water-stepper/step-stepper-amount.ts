import {
  STEPPER_INCREMENT_ML,
  STEPPER_MAX_ML,
  STEPPER_MIN_ML,
} from "@/lib/constants/water";

export function clampStepperAmount(amountMl: number): number {
  return Math.min(STEPPER_MAX_ML, Math.max(STEPPER_MIN_ML, amountMl));
}

export function stepStepperAmount(
  amountMl: number,
  direction: 1 | -1,
): number {
  return clampStepperAmount(amountMl + direction * STEPPER_INCREMENT_ML);
}

export function readStoredStepperAmount(
  storedValue: string | null,
  fallback = STEPPER_MIN_ML,
): number {
  if (!storedValue) {
    return clampStepperAmount(fallback);
  }

  const parsed = Number(storedValue);
  if (Number.isNaN(parsed)) {
    return clampStepperAmount(fallback);
  }

  return clampStepperAmount(parsed);
}
