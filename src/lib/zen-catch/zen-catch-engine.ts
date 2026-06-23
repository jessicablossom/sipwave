import {
  DROP_BASE_SIZE,
  DROP_MAX_SPEED,
  DROP_MIN_SPEED,
  PLAYER_BASE_SIZE,
  PLAYER_GROWTH_PER_WATER,
  PLAYER_MAX_SCALE,
  PLAYER_MIN_SCALE,
  PLAYER_Y,
  PLAYFIELD_HEIGHT,
  PLAYFIELD_WIDTH,
  SPAWN_INTERVAL_MIN_MS,
  SPAWN_INTERVAL_START_MS,
  STUN_DURATION_MS,
  SUN_DROP_SIZE,
  MAX_SUN_HITS,
  WATER_DROP_WEIGHT,
  ZEN_CATCH_DIFFICULTY_RAMP_MS,
  ZEN_CATCH_HIGH_SCORE_KEY,
} from "./constants";
import { getZenCatchScoreSpeedMultiplier } from "./score-speed-boost";
import type {
  FallingDrop,
  ZenCatchFinishReason,
  ZenCatchGameState,
  ZenCatchInput,
  ZenCatchTickResult,
} from "./types";

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function lerp(from: number, to: number, t: number): number {
  return from + (to - from) * t;
}

export function createInitialZenCatchState(): ZenCatchGameState {
  return {
    phase: "idle",
    elapsedMs: 0,
    score: 0,
    playerX: PLAYFIELD_WIDTH / 2,
    playerScale: PLAYER_MIN_SCALE,
    stunnedMs: 0,
    sunHits: 0,
    finishReason: null,
    drops: [],
    msUntilNextSpawn: 0,
    dropCounter: 0,
  };
}

export function startZenCatchGame(state: ZenCatchGameState): ZenCatchGameState {
  return {
    ...createInitialZenCatchState(),
    phase: "playing",
  };
}

export function isPlayerStunned(state: ZenCatchGameState): boolean {
  return state.stunnedMs > 0;
}

function progressRatio(elapsedMs: number): number {
  return clamp(elapsedMs / ZEN_CATCH_DIFFICULTY_RAMP_MS, 0, 1);
}

function currentFallSpeed(elapsedMs: number, score: number): number {
  const base = lerp(DROP_MIN_SPEED, DROP_MAX_SPEED, progressRatio(elapsedMs));
  return base * getZenCatchScoreSpeedMultiplier(score);
}

function currentSpawnInterval(elapsedMs: number, score: number): number {
  const base = lerp(SPAWN_INTERVAL_START_MS, SPAWN_INTERVAL_MIN_MS, progressRatio(elapsedMs));
  return base / getZenCatchScoreSpeedMultiplier(score);
}

function playerRadius(scale: number): number {
  return (PLAYER_BASE_SIZE * scale) / 2;
}

function dropRadius(size: number): number {
  return size / 2;
}

function getPlayerHitboxCenterY(scale: number): number {
  return PLAYER_Y - playerRadius(scale) * 0.5;
}

export function clampPlayerX(x: number): number {
  const radius = playerRadius(PLAYER_MAX_SCALE);
  return clamp(x, radius, PLAYFIELD_WIDTH - radius);
}

export function spawnDrop(
  state: ZenCatchGameState,
  random: () => number = Math.random,
): FallingDrop {
  const id = `drop-${state.dropCounter + 1}`;
  const margin = DROP_BASE_SIZE;
  const x = margin + random() * (PLAYFIELD_WIDTH - margin * 2);
  const kind = random() < WATER_DROP_WEIGHT ? "water" : "sun";
  const speed = currentFallSpeed(state.elapsedMs, state.score);
  const size = kind === "water" ? DROP_BASE_SIZE : SUN_DROP_SIZE;

  return {
    id,
    x,
    y: -size,
    size,
    speed,
    kind,
  };
}

function circlesOverlap(
  ax: number,
  ay: number,
  ar: number,
  bx: number,
  by: number,
  br: number,
): boolean {
  const dx = ax - bx;
  const dy = ay - by;
  const distance = Math.hypot(dx, dy);
  return distance <= ar + br;
}

function finishGame(
  state: ZenCatchGameState,
  reason: ZenCatchFinishReason,
): ZenCatchGameState {
  return {
    ...state,
    phase: "finished",
    drops: [],
    stunnedMs: 0,
    finishReason: reason,
  };
}

export function tickZenCatchGame(
  state: ZenCatchGameState,
  deltaMs: number,
  input: ZenCatchInput = {},
  random: () => number = Math.random,
): ZenCatchTickResult {
  if (state.phase !== "playing") {
    return { state, caughtWater: 0, hitSun: 0 };
  }

  const stunnedMs = Math.max(0, state.stunnedMs - deltaMs);
  const canCatch = stunnedMs <= 0;

  let nextState: ZenCatchGameState = {
    ...state,
    stunnedMs,
    playerX: canCatch
      ? input.playerX !== undefined
        ? clampPlayerX(input.playerX)
        : state.playerX
      : state.playerX,
    elapsedMs: state.elapsedMs + deltaMs,
    drops: state.drops.map((drop) => ({
      ...drop,
      y: drop.y + drop.speed * (deltaMs / 1000),
    })),
    msUntilNextSpawn: state.msUntilNextSpawn - deltaMs,
  };

  let caughtWater = 0;
  let hitSun = 0;
  const remainingDrops: FallingDrop[] = [];
  const hitboxY = getPlayerHitboxCenterY(nextState.playerScale);
  const hitboxR = playerRadius(nextState.playerScale);

  for (const drop of nextState.drops) {
    const caught = circlesOverlap(
      nextState.playerX,
      hitboxY,
      hitboxR,
      drop.x,
      drop.y,
      dropRadius(drop.size),
    );

    if (caught) {
      if (drop.kind === "sun") {
        hitSun += 1;
        const sunHits = nextState.sunHits + 1;
        nextState = {
          ...nextState,
          sunHits,
          stunnedMs: sunHits >= MAX_SUN_HITS ? 0 : STUN_DURATION_MS,
        };

        if (sunHits >= MAX_SUN_HITS) {
          nextState = finishGame(nextState, "sun");
        }

        continue;
      }

      if (canCatch) {
        caughtWater += 1;
        continue;
      }
    }

    if (drop.y - drop.size > PLAYFIELD_HEIGHT) {
      continue;
    }

    if (drop.y < PLAYFIELD_HEIGHT + drop.size) {
      remainingDrops.push(drop);
    }
  }

  nextState = {
    ...nextState,
    drops: remainingDrops,
    score: nextState.score + caughtWater,
    playerScale: clamp(
      nextState.playerScale + caughtWater * PLAYER_GROWTH_PER_WATER,
      PLAYER_MIN_SCALE,
      PLAYER_MAX_SCALE,
    ),
  };

  while (nextState.phase === "playing" && nextState.msUntilNextSpawn <= 0) {
    const drop = spawnDrop(nextState, random);
    nextState = {
      ...nextState,
      drops: [...nextState.drops, drop],
      dropCounter: nextState.dropCounter + 1,
      msUntilNextSpawn:
        nextState.msUntilNextSpawn + currentSpawnInterval(nextState.elapsedMs, nextState.score),
    };
  }

  return { state: nextState, caughtWater, hitSun };
}

export function readZenCatchHighScore(): number {
  if (typeof window === "undefined") {
    return 0;
  }

  const raw = localStorage.getItem(ZEN_CATCH_HIGH_SCORE_KEY);
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

export function writeZenCatchHighScore(score: number): number {
  const best = Math.max(readZenCatchHighScore(), score);

  if (typeof window !== "undefined") {
    localStorage.setItem(ZEN_CATCH_HIGH_SCORE_KEY, String(best));
  }

  return best;
}
