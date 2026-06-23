import { describe, expect, it } from "vitest";
import {
  MAX_SUN_HITS,
  PLAYER_GROWTH_PER_WATER,
  PLAYER_MIN_SCALE,
  STUN_DURATION_MS,
  ZEN_CATCH_DIFFICULTY_RAMP_MS,
} from "./constants";
import {
  createInitialZenCatchState,
  isPlayerStunned,
  spawnDrop,
  startZenCatchGame,
  tickZenCatchGame,
} from "./zen-catch-engine";

describe("zen-catch engine", () => {
  it("starts in idle and moves to playing", () => {
    const idle = createInitialZenCatchState();
    expect(idle.phase).toBe("idle");

    const playing = startZenCatchGame(idle);
    expect(playing.phase).toBe("playing");
    expect(playing.score).toBe(0);
    expect(playing.playerScale).toBe(PLAYER_MIN_SCALE);
    expect(playing.stunnedMs).toBe(0);
    expect(playing.sunHits).toBe(0);
  });

  it("keeps playing past the old 30 second mark", () => {
    let state = startZenCatchGame(createInitialZenCatchState());
    const result = tickZenCatchGame(state, 60_000, {}, () => 0.9);

    expect(result.state.phase).toBe("playing");
    expect(result.state.elapsedMs).toBe(60_000);
  });

  it("ramps difficulty up to the ramp duration then plateaus", () => {
    let state = startZenCatchGame(createInitialZenCatchState());

    const early = tickZenCatchGame(state, 1_000, {}, () => 0.5);
    const late = tickZenCatchGame(
      { ...startZenCatchGame(createInitialZenCatchState()), elapsedMs: ZEN_CATCH_DIFFICULTY_RAMP_MS, msUntilNextSpawn: 0 },
      16,
      {},
      () => 0.5,
    );

    const earlyDrop = early.state.drops.at(-1);
    const lateDrop = late.state.drops.at(-1);

    expect(earlyDrop).toBeDefined();
    expect(lateDrop).toBeDefined();
    expect(lateDrop!.speed).toBeGreaterThan(earlyDrop!.speed);
  });

  it("grows the player when catching water", () => {
    let state = startZenCatchGame(createInitialZenCatchState());
    state = {
      ...state,
      playerX: 160,
      msUntilNextSpawn: 9999,
      drops: [
        {
          id: "drop-1",
          x: 160,
          y: 314,
          size: 24,
          speed: 100,
          kind: "water",
        },
      ],
    };

    const { state: next, caughtWater } = tickZenCatchGame(state, 16, {}, () => 0.1);
    expect(caughtWater).toBe(1);
    expect(next.score).toBe(1);
    expect(next.playerScale).toBeCloseTo(PLAYER_MIN_SCALE + PLAYER_GROWTH_PER_WATER);
    expect(next.drops).toHaveLength(0);
  });

  it("stuns the player for 2 seconds when hitting the sun", () => {
    let state = startZenCatchGame(createInitialZenCatchState());
    state = {
      ...state,
      playerX: 160,
      msUntilNextSpawn: 9999,
      drops: [
        {
          id: "drop-1",
          x: 160,
          y: 314,
          size: 20,
          speed: 100,
          kind: "sun",
        },
      ],
    };

    const { state: next, hitSun } = tickZenCatchGame(state, 16, {}, () => 0.1);
    expect(hitSun).toBe(1);
    expect(next.score).toBe(0);
    expect(next.sunHits).toBe(1);
    expect(next.stunnedMs).toBe(STUN_DURATION_MS);
    expect(isPlayerStunned(next)).toBe(true);
    expect(next.phase).toBe("playing");
  });

  it("ends the game after three sun hits", () => {
    let state = startZenCatchGame(createInitialZenCatchState());
    state = {
      ...state,
      playerX: 160,
      msUntilNextSpawn: 9999,
      sunHits: MAX_SUN_HITS - 1,
      drops: [
        {
          id: "drop-1",
          x: 160,
          y: 314,
          size: 20,
          speed: 100,
          kind: "sun",
        },
      ],
    };

    const { state: next } = tickZenCatchGame(state, 16, {}, () => 0.1);
    expect(next.sunHits).toBe(MAX_SUN_HITS);
    expect(next.phase).toBe("finished");
    expect(next.finishReason).toBe("sun");
  });

  it("does not catch water while stunned", () => {
    let state = startZenCatchGame(createInitialZenCatchState());
    state = {
      ...state,
      playerX: 160,
      stunnedMs: STUN_DURATION_MS,
      msUntilNextSpawn: 9999,
      drops: [
        {
          id: "drop-1",
          x: 160,
          y: 314,
          size: 24,
          speed: 100,
          kind: "water",
        },
      ],
    };

    const { state: next, caughtWater } = tickZenCatchGame(state, 16, {}, () => 0.1);
    expect(caughtWater).toBe(0);
    expect(next.score).toBe(0);
    expect(next.drops).toHaveLength(1);
  });

  it("freezes horizontal movement while stunned", () => {
    let state = startZenCatchGame(createInitialZenCatchState());
    state = {
      ...state,
      playerX: 120,
      stunnedMs: STUN_DURATION_MS,
      msUntilNextSpawn: 9999,
    };

    const { state: next } = tickZenCatchGame(state, 16, { playerX: 280 }, () => 0.1);
    expect(next.playerX).toBe(120);
  });

  it("ramps fall speed after reaching 60 points", () => {
    const lowScore = spawnDrop(
      {
        ...startZenCatchGame(createInitialZenCatchState()),
        elapsedMs: ZEN_CATCH_DIFFICULTY_RAMP_MS,
        score: 59,
      },
      () => 0.5,
    );

    const highScore = spawnDrop(
      {
        ...startZenCatchGame(createInitialZenCatchState()),
        elapsedMs: ZEN_CATCH_DIFFICULTY_RAMP_MS,
        score: 60,
      },
      () => 0.5,
    );

    expect(highScore.speed).toBeGreaterThan(lowScore.speed);
  });
});
