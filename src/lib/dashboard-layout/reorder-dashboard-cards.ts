import type { DashboardCardId } from "@/lib/dashboard-layout/types";

export function reorderDashboardCards(
  order: readonly DashboardCardId[],
  activeId: DashboardCardId,
  overId: DashboardCardId,
): DashboardCardId[] {
  if (activeId === overId) {
    return [...order];
  }

  const fromIndex = order.indexOf(activeId);
  const toIndex = order.indexOf(overId);

  if (fromIndex === -1 || toIndex === -1) {
    return [...order];
  }

  const next = [...order];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}
