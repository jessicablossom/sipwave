import { DASHBOARD_LAYOUT_STORAGE_KEY } from "@/lib/dashboard-layout/constants";
import { normalizeDashboardCardOrder } from "@/lib/dashboard-layout/normalize-dashboard-card-order";
import type { DashboardCardId } from "@/lib/dashboard-layout/types";

export function readDashboardCardOrder(): DashboardCardId[] {
  if (typeof window === "undefined") {
    return normalizeDashboardCardOrder([]);
  }

  try {
    const raw = localStorage.getItem(DASHBOARD_LAYOUT_STORAGE_KEY);
    if (!raw) {
      return normalizeDashboardCardOrder([]);
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return normalizeDashboardCardOrder([]);
    }

    return normalizeDashboardCardOrder(parsed.filter((item) => typeof item === "string"));
  } catch {
    return normalizeDashboardCardOrder([]);
  }
}

export function writeDashboardCardOrder(order: readonly DashboardCardId[]): void {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.setItem(DASHBOARD_LAYOUT_STORAGE_KEY, JSON.stringify(order));
}
