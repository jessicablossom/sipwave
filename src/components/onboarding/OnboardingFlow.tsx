"use client";

import { useState } from "react";
import { MAX_DAILY_GOAL_ML, MIN_DAILY_GOAL_ML } from "@/lib/constants/water";
import { calculateDailyWaterGoal } from "@/lib/water-calculator";
import type { SetupMethod, UserProfile } from "@/lib/types/water";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { WaterMascot } from "@/components/ui/WaterMascot";
import { HydrationHeroIllustration } from "@/components/illustrations";
import { useLocale } from "@/contexts/LocaleContext";

interface OnboardingFlowProps {
  onComplete: (profile: UserProfile) => void;
}

type OnboardingStep = "welcome" | "method" | "manual" | "calculate";

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const { t, format } = useLocale();
  const [step, setStep] = useState<OnboardingStep>("welcome");
  const [manualGoal, setManualGoal] = useState("2000");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  const [calculatedGoal, setCalculatedGoal] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const finish = (dailyGoalMl: number, setupMethod: SetupMethod) => {
    onComplete({
      dailyGoalMl,
      onboardedAt: new Date().toISOString(),
      setupMethod,
    });
  };

  const handleManualSubmit = () => {
    const goal = Number(manualGoal);
    if (Number.isNaN(goal) || goal < MIN_DAILY_GOAL_ML || goal > MAX_DAILY_GOAL_ML) {
      setError(
        format(t.manualGoalError, {
          min: MIN_DAILY_GOAL_ML,
          max: MAX_DAILY_GOAL_ML,
        }),
      );
      return;
    }
    finish(goal, "manual");
  };

  const handleCalculate = () => {
    const weightKg = Number(weight);
    const heightCm = Number(height);
    const ageYears = Number(age);

    if (
      Number.isNaN(weightKg) ||
      Number.isNaN(heightCm) ||
      Number.isNaN(ageYears) ||
      weightKg <= 0 ||
      heightCm <= 0 ||
      ageYears <= 0
    ) {
      setError(t.invalidBodyMetrics);
      return;
    }

    try {
      const goal = calculateDailyWaterGoal({
        weightKg,
        heightCm,
        age: ageYears,
      });
      setCalculatedGoal(goal);
      setError(null);
    } catch {
      setError(t.calculationFailed);
    }
  };

  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-md flex-col justify-center gap-6 px-4 py-10 pt-16 lg:max-w-lg">
      {step === "welcome" && (
        <GlassCard variant="hero" className="text-center">
          <HydrationHeroIllustration className="mx-auto mb-4" />
          <WaterMascot mood="idle" size="md" className="mb-3" />
          <h1 className="text-3xl font-bold tracking-tight text-sip-950">
            {t.appName}
          </h1>
          <p className="mx-auto mt-3 max-w-xs text-base font-medium leading-relaxed text-sip-800/70">
            {t.welcomeDescription}
          </p>
          <GlassButton
            className="mt-8 w-full"
            size="lg"
            onClick={() => setStep("method")}
          >
            {t.getStarted}
          </GlassButton>
        </GlassCard>
      )}

      {step === "method" && (
        <GlassCard>
          <WaterMascot mood="idle" size="sm" className="mb-2" />
          <h2 className="text-2xl font-extrabold text-sip-900">{t.howMuchWater}</h2>
          <div className="mt-6 flex flex-col gap-3">
            <GlassButton variant="primary" onClick={() => setStep("manual")}>
              {t.knowMyGoal}
            </GlassButton>
            <GlassButton variant="secondary" onClick={() => setStep("calculate")}>
              {t.calculateForMe}
            </GlassButton>
          </div>
        </GlassCard>
      )}

      {step === "manual" && (
        <GlassCard>
          <h2 className="text-xl font-extrabold text-sip-900">{t.manualGoal}</h2>
          <label className="mt-4 block text-sm font-bold text-sip-800/75">
            {t.dailyGoalMl}
          </label>
          <input
            type="number"
            value={manualGoal}
            onChange={(e) => {
              setManualGoal(e.target.value);
              setError(null);
            }}
            className="mt-2 w-full rounded-2xl border border-white/40 bg-white/30 px-4 py-3 text-lg text-sip-950 outline-none backdrop-blur-xl focus:border-sip-300"
            min={MIN_DAILY_GOAL_ML}
            max={MAX_DAILY_GOAL_ML}
          />
          {error && <p className="mt-2 text-sm text-sip-error">{error}</p>}
          <div className="mt-6 flex gap-3">
            <GlassButton variant="ghost" onClick={() => setStep("method")}>
              {t.back}
            </GlassButton>
            <GlassButton className="flex-1" onClick={handleManualSubmit}>
              {t.saveGoal}
            </GlassButton>
          </div>
        </GlassCard>
      )}

      {step === "calculate" && (
        <GlassCard>
          <h2 className="text-xl font-extrabold text-sip-900">
            {t.hydrationCalculator}
          </h2>

          <div className="mt-5 space-y-3">
            <input
              type="number"
              placeholder={t.weightPlaceholder}
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full rounded-2xl border border-white/40 bg-white/30 px-4 py-3 text-sip-950 outline-none backdrop-blur-xl"
            />
            <input
              type="number"
              placeholder={t.heightPlaceholder}
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="w-full rounded-2xl border border-white/40 bg-white/30 px-4 py-3 text-sip-950 outline-none backdrop-blur-xl"
            />
            <input
              type="number"
              placeholder={t.agePlaceholder}
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full rounded-2xl border border-white/40 bg-white/30 px-4 py-3 text-sip-950 outline-none backdrop-blur-xl"
            />
          </div>

          {calculatedGoal !== null && (
            <div className="mt-4 rounded-2xl bg-sip-400/20 px-4 py-3 text-center">
              <p className="text-sm text-sip-900/70">{t.suggestedGoal}</p>
              <p className="text-3xl font-semibold text-sip-950">
                {calculatedGoal} ml
              </p>
            </div>
          )}

          {error && <p className="mt-2 text-sm text-sip-error">{error}</p>}

          <div className="mt-6 flex flex-col gap-3">
            <GlassButton onClick={handleCalculate}>{t.calculate}</GlassButton>
            {calculatedGoal !== null && (
              <GlassButton
                variant="primary"
                onClick={() => finish(calculatedGoal, "calculated")}
              >
                {t.useThisGoal}
              </GlassButton>
            )}
            <GlassButton variant="ghost" onClick={() => setStep("method")}>
              {t.back}
            </GlassButton>
          </div>
        </GlassCard>
      )}
    </div>
  );
}
