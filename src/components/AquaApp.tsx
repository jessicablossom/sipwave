"use client";

import { useEffect } from "react";
import { OnboardingFlow } from "@/components/onboarding/OnboardingFlow";
import { SortableDashboardGrid } from "@/components/dashboard/SortableDashboardGrid";
import { WeeklyChart } from "@/components/calendar/WeeklyChart";
import { WaterStepper } from "@/components/dashboard/WaterStepper";
import { TodayEntries } from "@/components/dashboard/TodayEntries";
import { WaterRing } from "@/components/dashboard/WaterRing";
import {
  GlassWaterIcon,
  ListIcon,
  ResetIcon,
  iconSizes,
} from "@/components/icons";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { WaterMascot } from "@/components/ui/WaterMascot";
import { useDashboardLayout } from "@/contexts/DashboardLayoutContext";
import { useLocale } from "@/contexts/LocaleContext";
import { useWaterTracker } from "@/hooks/useWaterTracker";
import { getWaterProgress } from "@/lib/water-progress";

export function AquaApp() {
  const { t } = useLocale();
  const { isEditMode, setDashboardMounted } = useDashboardLayout();
  const {
    isReady,
    profile,
    todayTotalMl,
    todayEntries,
    weekDays,
    completeOnboarding,
    addWater,
    removeEntry,
    resetAll,
  } = useWaterTracker();

  useEffect(() => {
    setDashboardMounted(true);
    return () => setDashboardMounted(false);
  }, [setDashboardMounted]);

  if (!isReady) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <WaterMascot mood="idle" size="lg" />
        <div className="flex gap-1">
          {[0, 1, 2].map((dot) => (
            <span
              key={dot}
              className="h-2 w-2 animate-bounce rounded-full bg-sip-400/80"
              style={{ animationDelay: `${dot * 0.12}s` }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (!profile) {
    return <OnboardingFlow onComplete={completeOnboarding} />;
  }

  const progress = getWaterProgress(todayTotalMl, profile.dailyGoalMl);

  const headerTitle = progress.isOverGoal
    ? t.goalExceeded
    : progress.isGoalMet
      ? t.goalMet
      : t.keepHydrating;

  const mascotMood = progress.isOverGoal
    ? "splash"
    : progress.isGoalMet
      ? "happy"
      : "idle";

  const dashboardCards = {
    ring: (
      <GlassCard
        variant="hero"
        className="flex h-full min-h-[280px] items-center justify-center lg:min-h-[380px]"
      >
        <WaterRing totalMl={todayTotalMl} goalMl={profile.dailyGoalMl} />
      </GlassCard>
    ),
    addWater: (
      <GlassCard className="flex h-full min-h-[240px] flex-col space-y-5 lg:min-h-[280px]">
        <SectionTitle icon={<GlassWaterIcon size={iconSizes.md} />}>
          {t.addWater}
        </SectionTitle>
        <WaterStepper onAdd={addWater} />
      </GlassCard>
    ),
    todayLog: (
      <GlassCard className="flex h-full min-h-[240px] flex-col lg:min-h-[280px]">
        <SectionTitle icon={<ListIcon size={iconSizes.md} />} className="mb-4">
          {t.todayLog}
        </SectionTitle>
        <TodayEntries entries={todayEntries} onRemove={removeEntry} />
      </GlassCard>
    ),
    weekly: <WeeklyChart days={weekDays} />,
  };

  return (
    <main className="mx-auto w-full px-2.5 py-6 pb-12 pt-16 lg:max-w-6xl lg:px-10 lg:py-10">
      <header className="animate-fade-up mb-8 flex flex-col items-center gap-3 text-center lg:mb-10">
        <WaterMascot mood={mascotMood} size="md" />
        <div>
          <p className="text-xs font-medium tracking-wide text-sip-600/70">{t.today}</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-sip-950 lg:text-4xl">
            {headerTitle}
          </h1>
          {isEditMode ? (
            <p className="mx-auto mt-3 max-w-sm text-xs font-semibold text-sip-600/80">
              {t.editLayoutHint}
            </p>
          ) : null}
        </div>
      </header>

      <SortableDashboardGrid cards={dashboardCards} />

      {!isEditMode ? (
        <div className="animate-fade-up stagger-4 mt-8 text-center">
          <GlassButton variant="ghost" size="sm" onClick={resetAll}>
            <span className="inline-flex items-center gap-2">
              <ResetIcon size={iconSizes.sm} />
              {t.resetConfig}
            </span>
          </GlassButton>
        </div>
      ) : null}
    </main>
  );
}
