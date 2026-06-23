import {
  DASHBOARD_CARD_IDS,
  DEFAULT_DASHBOARD_CARD_ORDER,
} from "@/lib/dashboard-layout/constants";
import type { DashboardCardId } from "@/lib/dashboard-layout/types";

const VALID_IDS = new Set<DashboardCardId>(DASHBOARD_CARD_IDS);

function isDashboardCardId(value: string): value is DashboardCardId {
  return VALID_IDS.has(value as DashboardCardId);
}

export function normalizeDashboardCardOrder(
  order: readonly string[],
): DashboardCardId[] {
  const seen = new Set<DashboardCardId>();
  const normalized: DashboardCardId[] = [];

  for (const id of order) {
    if (!isDashboardCardId(id) || seen.has(id)) {
      continue;
    }

    seen.add(id);
    normalized.push(id);
  }

  for (const id of DEFAULT_DASHBOARD_CARD_ORDER) {
    if (!seen.has(id)) {
      normalized.push(id);
    }
  }

  return normalized;
}
