export type DropKind = "water" | "sun";

export type ZenCatchPhase = "idle" | "playing" | "finished";

export type ZenCatchFinishReason = "sun";

export interface FallingDrop {
  id: string;
  x: number;
  y: number;
  size: number;
  speed: number;
  kind: DropKind;
}

export interface ZenCatchGameState {
  phase: ZenCatchPhase;
  elapsedMs: number;
  score: number;
  playerX: number;
  playerScale: number;
  stunnedMs: number;
  sunHits: number;
  finishReason: ZenCatchFinishReason | null;
  drops: FallingDrop[];
  msUntilNextSpawn: number;
  dropCounter: number;
}

export interface ZenCatchTickResult {
  state: ZenCatchGameState;
  caughtWater: number;
  hitSun: number;
}

export interface ZenCatchInput {
  playerX?: number;
}
