"use client";

import { useCallback, useEffect, useState } from "react";
import {
  STEPPER_DEFAULT_ML,
  STEPPER_LAST_AMOUNT_KEY,
  STEPPER_QUICK_SET_ML,
} from "@/lib/constants/water";
import {
  clampStepperAmount,
  readStoredStepperAmount,
  stepStepperAmount,
} from "@/lib/water-stepper";
import { GlassButton } from "@/components/ui/GlassButton";
import { useLocale } from "@/contexts/LocaleContext";

interface WaterStepperProps {
  onAdd: (amountMl: number) => void;
}

const controlClass =
  "flex h-12 w-12 items-center justify-center rounded-2xl border border-white/70 bg-white/55 text-xl font-medium text-sip-800 shadow-[0_8px_20px_-14px_var(--sip-shadow-sm)] ring-1 ring-inset ring-white/80 transition hover:bg-white/75 active:scale-95";

function readInitialAmount(): number {
  if (typeof window === "undefined") {
    return STEPPER_DEFAULT_ML;
  }

  return readStoredStepperAmount(
    localStorage.getItem(STEPPER_LAST_AMOUNT_KEY),
    STEPPER_DEFAULT_ML,
  );
}

export function WaterStepper({ onAdd }: WaterStepperProps) {
  const { t } = useLocale();
  const [amountMl, setAmountMl] = useState(STEPPER_DEFAULT_ML);

  useEffect(() => {
    setAmountMl(readInitialAmount());
  }, []);

  const persistAmount = useCallback((nextAmount: number) => {
    const clamped = clampStepperAmount(nextAmount);
    setAmountMl(clamped);
    localStorage.setItem(STEPPER_LAST_AMOUNT_KEY, String(clamped));
  }, []);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label={t.decreaseAmount}
          onClick={() => persistAmount(stepStepperAmount(amountMl, -1))}
          className={controlClass}
        >
          −
        </button>

        <div className="min-w-[8rem] rounded-2xl border border-white/60 bg-white/40 px-4 py-3 text-center ring-1 ring-inset ring-white/70">
          <span className="block text-4xl font-bold tabular-nums tracking-tight text-sip-950">
            {amountMl}
          </span>
          <span className="text-xs font-medium uppercase tracking-wider text-sip-600/60">
            ml
          </span>
        </div>

        <button
          type="button"
          aria-label={t.increaseAmount}
          onClick={() => persistAmount(stepStepperAmount(amountMl, 1))}
          className={`${controlClass} bg-gradient-to-br from-sip-100/90 to-sip-200/70`}
        >
          +
        </button>
      </div>

      <GlassButton className="w-full" size="lg" onClick={() => onAdd(amountMl)}>
        {t.logWater}
      </GlassButton>

      <div className="flex flex-wrap justify-center gap-2">
        <span className="w-full text-center text-xs font-medium text-sip-600/55">
          {t.quickSetLabel}
        </span>
        {STEPPER_QUICK_SET_ML.map((quickAmount) => (
          <button
            key={quickAmount}
            type="button"
            onClick={() => persistAmount(quickAmount)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
              amountMl === quickAmount
                ? "border-sip-400/50 bg-sip-500/15 text-sip-900"
                : "border-white/55 bg-white/40 text-sip-800/70 hover:bg-white/60"
            }`}
          >
            {quickAmount} ml
          </button>
        ))}
      </div>
    </div>
  );
}
