import {
  CHILD_AGE_THRESHOLD,
  GOAL_ROUNDING_ML,
  MAX_DAILY_GOAL_ML,
  MIN_DAILY_GOAL_ML,
  ML_PER_KG_ADULT,
  ML_PER_KG_CHILD,
  ML_PER_KG_SENIOR,
  SENIOR_AGE_THRESHOLD,
} from "@/lib/constants/water";
import type { BodyMetrics } from "@/lib/types/water";

function getMlPerKg(age: number): number {
  if (age < CHILD_AGE_THRESHOLD) return ML_PER_KG_CHILD;
  if (age >= SENIOR_AGE_THRESHOLD) return ML_PER_KG_SENIOR;
  return ML_PER_KG_ADULT;
}

function getBmiMultiplier(weightKg: number, heightCm: number): number {
  const heightM = heightCm / 100;
  if (heightM <= 0) return 1;

  const bmi = weightKg / (heightM * heightM);
  if (bmi >= 30) return 1.08;
  if (bmi <= 18.5) return 0.95;
  return 1;
}

export function calculateDailyWaterGoal(metrics: BodyMetrics): number {
  const { weightKg, heightCm, age } = metrics;

  if (weightKg <= 0 || heightCm <= 0 || age <= 0) {
    throw new Error("Invalid body metrics for water goal calculation");
  }

  let ml = weightKg * getMlPerKg(age);
  ml *= getBmiMultiplier(weightKg, heightCm);

  ml = Math.max(MIN_DAILY_GOAL_ML, Math.min(MAX_DAILY_GOAL_ML, ml));

  return Math.round(ml / GOAL_ROUNDING_ML) * GOAL_ROUNDING_ML;
}
