export const ZEN_CATCH_SCORE_SPEED_THRESHOLD = 60;
/** Extra fall-speed multiplier gained per point above the threshold. */
export const ZEN_CATCH_SCORE_SPEED_STEP = 0.018;
export const ZEN_CATCH_SCORE_SPEED_MAX_MULTIPLIER = 2;

/**
 * Speed and spawn pressure ramp up once the player reaches 60 points.
 */
export function getZenCatchScoreSpeedMultiplier(score: number): number {
  if (score < ZEN_CATCH_SCORE_SPEED_THRESHOLD) {
    return 1;
  }

  const stepsAbove = score - ZEN_CATCH_SCORE_SPEED_THRESHOLD + 1;
  const multiplier = 1 + stepsAbove * ZEN_CATCH_SCORE_SPEED_STEP;

  return Math.min(multiplier, ZEN_CATCH_SCORE_SPEED_MAX_MULTIPLIER);
}
