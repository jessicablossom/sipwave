"use client";

import { useEffect, useRef, useState } from "react";
import { GoalCelebration } from "@/components/dashboard/GoalCelebration";
import { useLocale } from "@/contexts/LocaleContext";
import { RING_GRADIENT_STOPS } from "@/lib/constants/theme";
import { getWaterProgress } from "@/lib/water-progress";

interface WaterRingProps {
  totalMl: number;
  goalMl: number;
}

const GOAL_RADIUS = 82;
const OVERFLOW_RADIUS = 93;
const GOAL_STROKE = 16;
const OVERFLOW_STROKE = 9;
const LOG_SPLASH_MS = 720;

function ringOffset(radius: number, progress: number): number {
  const circumference = 2 * Math.PI * radius;
  return circumference * (1 - progress);
}

function GradientStops({ stops }: { stops: readonly string[] }) {
  const step = 100 / Math.max(stops.length - 1, 1);

  return (
    <>
      {stops.map((color, index) => (
        <stop
          key={`${color}-${index}`}
          offset={`${index * step}%`}
          stopColor={color}
        />
      ))}
    </>
  );
}

export function WaterRing({ totalMl, goalMl }: WaterRingProps) {
  const { t, format } = useLocale();
  const progress = getWaterProgress(totalMl, goalMl);
  const [celebrate, setCelebrate] = useState(false);
  const [logSplash, setLogSplash] = useState(false);
  const wasGoalMet = useRef(false);
  const previousTotalMl = useRef<number | null>(null);

  useEffect(() => {
    const justReachedGoal =
      progress.isGoalMet && !wasGoalMet.current && totalMl > 0;

    if (justReachedGoal) {
      setCelebrate(true);
      const timer = window.setTimeout(() => setCelebrate(false), 3200);
      wasGoalMet.current = true;
      return () => window.clearTimeout(timer);
    }

    if (!progress.isGoalMet) {
      wasGoalMet.current = false;
    }
  }, [progress.isGoalMet, totalMl]);

  useEffect(() => {
    if (previousTotalMl.current === null) {
      previousTotalMl.current = totalMl;
      return;
    }

    if (totalMl > previousTotalMl.current) {
      setLogSplash(true);
      const timer = window.setTimeout(() => setLogSplash(false), LOG_SPLASH_MS);
      previousTotalMl.current = totalMl;
      return () => window.clearTimeout(timer);
    }

    previousTotalMl.current = totalMl;
  }, [totalMl]);

  const goalCircumference = 2 * Math.PI * GOAL_RADIUS;
  const overflowCircumference = 2 * Math.PI * OVERFLOW_RADIUS;
  const progressGradientId = progress.isGoalMet
    ? "goalCompleteGradient"
    : "waterGradient";

  return (
    <div
      className={`relative mx-auto h-60 w-60 ${
        logSplash ? "animate-ring-log-surge" : progress.isGoalMet ? "animate-ring-pop" : ""
      }`}
    >
      <div className="absolute inset-2 rounded-full bg-gradient-to-br from-sip-200/35 to-sip-300/20 blur-sm" />

      {logSplash ? (
        <>
          <span
            aria-hidden
            className="animate-ring-ripple pointer-events-none absolute inset-0 rounded-full border-2 border-sip-300/50"
          />
          <span
            aria-hidden
            className="animate-ring-ripple-delayed pointer-events-none absolute inset-3 rounded-full border border-sip-200/60"
          />
        </>
      ) : null}

      <GoalCelebration active={celebrate} />

      <svg className="h-full w-full -rotate-90" viewBox="0 0 200 200">
        <circle
          cx="100"
          cy="100"
          r={GOAL_RADIUS}
          fill="none"
          stroke="url(#trackGradient)"
          strokeWidth={GOAL_STROKE}
        />

        {progress.isOverGoal && (
          <circle
            cx="100"
            cy="100"
            r={OVERFLOW_RADIUS}
            fill="none"
            stroke="url(#overflowTrackGradient)"
            strokeWidth={OVERFLOW_STROKE}
          />
        )}

        <circle
          cx="100"
          cy="100"
          r={GOAL_RADIUS}
          fill="none"
          stroke={`url(#${progressGradientId})`}
          strokeWidth={GOAL_STROKE}
          strokeLinecap="round"
          strokeDasharray={goalCircumference}
          strokeDashoffset={ringOffset(GOAL_RADIUS, progress.goalProgress)}
          className={`transition-[stroke-dashoffset] duration-700 ease-out ${
            logSplash ? "animate-ring-stroke-glow" : ""
          }`}
        />

        {progress.isOverGoal && (
          <circle
            cx="100"
            cy="100"
            r={OVERFLOW_RADIUS}
            fill="none"
            stroke="url(#overflowGradient)"
            strokeWidth={OVERFLOW_STROKE}
            strokeLinecap="round"
            strokeDasharray={overflowCircumference}
            strokeDashoffset={ringOffset(
              OVERFLOW_RADIUS,
              progress.overflowProgress,
            )}
            className={`transition-[stroke-dashoffset] duration-700 ease-out ${
              logSplash ? "animate-ring-stroke-glow" : ""
            }`}
          />
        )}

        <defs>
          <linearGradient
            id="trackGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <GradientStops stops={RING_GRADIENT_STOPS.track} />
          </linearGradient>
          <linearGradient
            id="overflowTrackGradient"
            x1="0%"
            y1="100%"
            x2="100%"
            y2="0%"
          >
            <GradientStops stops={RING_GRADIENT_STOPS.overflowTrack} />
          </linearGradient>
          <linearGradient
            id="waterGradient"
            x1="15%"
            y1="0%"
            x2="85%"
            y2="100%"
          >
            <GradientStops stops={RING_GRADIENT_STOPS.water} />
          </linearGradient>
          <linearGradient
            id="goalCompleteGradient"
            x1="10%"
            y1="5%"
            x2="90%"
            y2="95%"
          >
            <GradientStops stops={RING_GRADIENT_STOPS.goalComplete} />
          </linearGradient>
          <linearGradient
            id="overflowGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <GradientStops stops={RING_GRADIENT_STOPS.overflow} />
          </linearGradient>
        </defs>
      </svg>

      <div
        className={`absolute inset-0 flex flex-col items-center justify-center text-center ${
          logSplash ? "animate-ring-number-pop" : ""
        }`}
      >
        <span className="text-4xl font-bold tabular-nums tracking-tight text-sip-950">
          {totalMl}
        </span>
        <span className="text-sm text-sip-900/60">/ {goalMl} ml</span>
        <span
          className={`mt-1 text-xs font-semibold ${
            progress.isOverGoal
              ? "text-sip-700"
              : progress.isGoalMet
                ? "text-sip-600"
                : "text-sip-700"
          }`}
        >
          {format(t.percentComplete, { percent: progress.displayPercent })}
        </span>
        {progress.isOverGoal && (
          <span className="mt-1.5 rounded-full border border-sip-300/50 bg-sip-100/60 px-2.5 py-0.5 text-xs font-bold text-sip-800 backdrop-blur-sm">
            {format(t.overflowExtra, { amount: progress.overflowMl })}
          </span>
        )}
      </div>
    </div>
  );
}
