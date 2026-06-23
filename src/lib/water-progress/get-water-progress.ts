export interface WaterProgressState {
  goalProgress: number;
  overflowMl: number;
  overflowProgress: number;
  displayPercent: number;
  isGoalMet: boolean;
  isOverGoal: boolean;
}

export function getWaterProgress(
  totalMl: number,
  goalMl: number,
): WaterProgressState {
  if (goalMl <= 0) {
    return {
      goalProgress: 0,
      overflowMl: 0,
      overflowProgress: 0,
      displayPercent: 0,
      isGoalMet: false,
      isOverGoal: false,
    };
  }

  const ratio = totalMl / goalMl;
  const overflowMl = Math.max(0, totalMl - goalMl);

  return {
    goalProgress: Math.min(ratio, 1),
    overflowMl,
    overflowProgress: overflowMl > 0 ? Math.min(overflowMl / goalMl, 1) : 0,
    displayPercent: Math.round(ratio * 100),
    isGoalMet: totalMl >= goalMl,
    isOverGoal: totalMl > goalMl,
  };
}
