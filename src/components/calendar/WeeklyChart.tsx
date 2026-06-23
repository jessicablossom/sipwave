"use client";

import type { WeekDaySummary } from "@/lib/types/water";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CalendarIcon, TargetIcon, iconSizes } from "@/components/icons";
import { useLocale } from "@/contexts/LocaleContext";

interface WeeklyChartProps {
  days: WeekDaySummary[];
}

export function WeeklyChart({ days }: WeeklyChartProps) {
  const { t } = useLocale();
  const maxValue = Math.max(...days.map((day) => day.totalMl), 1);

  return (
    <GlassCard className="flex h-full min-h-[240px] flex-col lg:min-h-[340px]">
      <div className="mb-5 flex items-start justify-between gap-3">
        <SectionTitle icon={<CalendarIcon size={iconSizes.md} />}>
          {t.thisWeek}
        </SectionTitle>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/40 px-2.5 py-1 text-xs font-medium text-sip-700/70">
          <TargetIcon size={iconSizes.sm} />
          {t.dailyGoal}
        </span>
      </div>

      <div className="flex flex-1 items-end justify-between gap-1.5 sm:gap-2">
        {days.map((day) => {
          const heightPercent = day.isFuture
            ? 10
            : Math.max((day.totalMl / maxValue) * 100, day.totalMl > 0 ? 14 : 10);

          return (
            <div
              key={day.date}
              className="flex flex-1 flex-col items-center gap-2"
            >
              <div className="relative flex h-36 w-full items-end justify-center lg:h-44">
                {day.goalMet && !day.isFuture ? (
                  <span className="absolute -top-1 h-2 w-2 rounded-full bg-sip-400 shadow-[0_0_10px_var(--sip-glow)]" />
                ) : null}
                <div
                  className={`w-full max-w-[1.75rem] rounded-full transition-all duration-700 ease-out ${
                    day.isFuture
                      ? "bg-white/25"
                      : day.goalMet
                        ? "bg-gradient-to-t from-sip-500 via-sip-400 to-sip-200 shadow-[0_8px_24px_-8px_var(--sip-glow)]"
                        : "bg-gradient-to-t from-sip-400/80 to-sip-200/70"
                  } ${day.isToday ? "ring-2 ring-white/70 ring-offset-2 ring-offset-transparent" : ""}`}
                  style={{ height: `${heightPercent}%` }}
                  title={`${day.totalMl} ml`}
                />
              </div>
              <span
                className={`text-[11px] capitalize ${
                  day.isToday ? "font-semibold text-sip-900" : "font-medium text-sip-700/55"
                }`}
              >
                {day.label}
              </span>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
