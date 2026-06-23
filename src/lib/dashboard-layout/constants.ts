import type { DashboardCardId } from "@/lib/dashboard-layout/types";

export const DASHBOARD_LAYOUT_STORAGE_KEY = "sipwave-dashboard-card-order-v1";

export const DEFAULT_DASHBOARD_CARD_ORDER = [
  "ring",
  "addWater",
  "todayLog",
  "weekly",
] as const satisfies readonly DashboardCardId[];

export const DASHBOARD_CARD_IDS = DEFAULT_DASHBOARD_CARD_ORDER;

/** Minimum heights so empty cards match filled ones in the bento grid. */
export const DASHBOARD_CARD_MIN_HEIGHT_CLASS: Record<DashboardCardId, string> = {
  ring: "min-h-[280px] lg:min-h-[380px]",
  addWater: "min-h-[240px] lg:min-h-[280px]",
  todayLog: "min-h-[240px] lg:min-h-[280px]",
  weekly: "min-h-[240px] lg:min-h-[340px]",
};
