import { describe, expect, it } from "vitest";
import { DEFAULT_DASHBOARD_CARD_ORDER } from "./constants";
import { normalizeDashboardCardOrder } from "./normalize-dashboard-card-order";
import { reorderDashboardCards } from "./reorder-dashboard-cards";

describe("normalizeDashboardCardOrder", () => {
  it("returns the default order when input is empty", () => {
    expect(normalizeDashboardCardOrder([])).toEqual([
      ...DEFAULT_DASHBOARD_CARD_ORDER,
    ]);
  });

  it("drops unknown ids and appends missing cards", () => {
    expect(
      normalizeDashboardCardOrder(["weekly", "unknown", "ring"]),
    ).toEqual(["weekly", "ring", "addWater", "todayLog"]);
  });
});

describe("reorderDashboardCards", () => {
  const order = [...DEFAULT_DASHBOARD_CARD_ORDER];

  it("moves a card before another card", () => {
    expect(reorderDashboardCards(order, "weekly", "ring")).toEqual([
      "weekly",
      "ring",
      "addWater",
      "todayLog",
    ]);
  });

  it("returns the same order when active and over ids match", () => {
    expect(reorderDashboardCards(order, "ring", "ring")).toEqual(order);
  });
});
