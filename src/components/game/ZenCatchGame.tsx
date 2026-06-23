"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { ZenCatchDropSprite } from "@/components/game/ZenCatchDropSprites";
import { SipDropMascot } from "@/components/illustrations";
import { GlassButton } from "@/components/ui/GlassButton";
import { useLocale } from "@/contexts/LocaleContext";
import {
  MAX_SUN_HITS,
  PLAYFIELD_HEIGHT,
  PLAYFIELD_WIDTH,
  createInitialZenCatchState,
  isPlayerStunned,
  readZenCatchHighScore,
  startZenCatchGame,
  tickZenCatchGame,
  writeZenCatchHighScore,
  type ZenCatchGameState,
} from "@/lib/zen-catch";

interface ZenCatchGameProps {
  onClose: () => void;
}

function clientXToPlayerX(clientX: number, rect: DOMRect): number {
  const relativeX = (clientX - rect.left) / rect.width;
  return relativeX * PLAYFIELD_WIDTH;
}

export function ZenCatchGame({ onClose }: ZenCatchGameProps) {
  const { t, format } = useLocale();
  const [gameState, setGameState] = useState<ZenCatchGameState>(() =>
    createInitialZenCatchState(),
  );
  const [highScore, setHighScore] = useState(0);
  const playfieldRef = useRef<HTMLDivElement>(null);
  const engineStateRef = useRef<ZenCatchGameState>(createInitialZenCatchState());
  const playerInputRef = useRef<number | undefined>(undefined);
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);

  const stunned = isPlayerStunned(gameState);

  useEffect(() => {
    setHighScore(readZenCatchHighScore());
  }, []);

  const syncReactState = useCallback((state: ZenCatchGameState) => {
    engineStateRef.current = state;
    setGameState(state);

    if (state.phase === "finished") {
      setHighScore(writeZenCatchHighScore(state.score));
    }
  }, []);

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    lastFrameRef.current = null;
  }, []);

  const startLoop = useCallback(() => {
    stopLoop();

    const frame = (timestamp: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = timestamp;
      }

      const deltaMs = Math.min(timestamp - lastFrameRef.current, 48);
      lastFrameRef.current = timestamp;

      const result = tickZenCatchGame(
        engineStateRef.current,
        deltaMs,
        { playerX: playerInputRef.current },
      );

      syncReactState(result.state);

      if (result.state.phase === "playing") {
        rafRef.current = requestAnimationFrame(frame);
      } else {
        stopLoop();
      }
    };

    rafRef.current = requestAnimationFrame(frame);
  }, [stopLoop, syncReactState]);

  useEffect(() => () => stopLoop(), [stopLoop]);

  const handleStart = () => {
    const next = startZenCatchGame(createInitialZenCatchState());
    syncReactState(next);
    startLoop();
  };

  const handlePlayAgain = () => {
    handleStart();
  };

  const updatePointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (isPlayerStunned(engineStateRef.current)) {
      return;
    }

    const rect = playfieldRef.current?.getBoundingClientRect();
    if (!rect) {
      return;
    }

    playerInputRef.current = clientXToPlayerX(event.clientX, rect);
  };

  useEffect(() => {
    if (gameState.phase !== "playing" || stunned) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      const step = 18;
      const current = playerInputRef.current ?? engineStateRef.current.playerX;

      if (event.key === "ArrowLeft") {
        playerInputRef.current = current - step;
      }

      if (event.key === "ArrowRight") {
        playerInputRef.current = current + step;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [gameState.phase, stunned]);

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 sm:gap-4">
      <div className="flex shrink-0 items-start justify-between gap-3">
        <h2 className="text-lg font-bold text-sip-950 sm:text-xl">{t.zenCatchTitle}</h2>
        {gameState.phase === "playing" ? (
          <div className="flex shrink-0 flex-col items-end gap-1">
            <p className="rounded-full border border-white/60 bg-white/50 px-3 py-1.5 text-sm font-bold tabular-nums text-amber-800">
              {format(t.zenCatchSunHits, {
                current: gameState.sunHits,
                max: MAX_SUN_HITS,
              })}
            </p>
            <p className="text-[11px] font-semibold tabular-nums text-sip-700/70">
              {format(t.zenCatchScore, { score: gameState.score })}
            </p>
          </div>
        ) : (
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-full border border-white/60 bg-white/45 px-3 py-1.5 text-xs font-semibold text-sip-800 sm:hidden"
          >
            {t.zenCatchClose}
          </button>
        )}
      </div>

      <div className="flex min-h-0 flex-1 items-stretch justify-center py-1 sm:py-2">
        <div
          ref={playfieldRef}
          className="zen-catch-playfield relative mx-auto aspect-[320/400] h-full w-full max-h-[min(72dvh,620px)] max-w-[560px] touch-none select-none overflow-hidden rounded-[1.25rem] border border-white/60 bg-gradient-to-b from-sip-50/90 to-sip-100/70 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.45)] sm:rounded-[1.5rem]"
          onPointerDown={(event) => {
            event.preventDefault();
            event.currentTarget.setPointerCapture(event.pointerId);
            updatePointer(event);
          }}
          onPointerMove={updatePointer}
          onPointerUp={(event) => {
            event.currentTarget.releasePointerCapture(event.pointerId);
          }}
        >
          {gameState.drops.map((drop) => {
            const widthPercent = (drop.size / PLAYFIELD_WIDTH) * 100;
            const heightPercent = ((drop.size * 1.25) / PLAYFIELD_HEIGHT) * 100;

            return (
              <div
                key={drop.id}
                className="pointer-events-none absolute"
                style={{
                  left: `${(drop.x / PLAYFIELD_WIDTH) * 100}%`,
                  top: `${(drop.y / PLAYFIELD_HEIGHT) * 100}%`,
                  width: `${widthPercent}%`,
                  height: `${heightPercent}%`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <ZenCatchDropSprite kind={drop.kind} />
              </div>
            );
          })}

          <div
            className="pointer-events-none absolute bottom-[10%] sm:bottom-[12%]"
            style={{
              left: `${(gameState.playerX / PLAYFIELD_WIDTH) * 100}%`,
              transform: "translateX(-50%)",
            }}
          >
            <div
              className={`relative origin-bottom ${stunned ? "animate-zen-catch-stunned" : ""}`}
              style={{
                ["--zen-player-scale" as string]: String(gameState.playerScale),
                transform: stunned ? undefined : `scale(${gameState.playerScale})`,
              }}
            >
              <div
                className={
                  stunned
                    ? "saturate-[0.5] brightness-[0.9] hue-rotate-[12deg]"
                    : ""
                }
              >
                <SipDropMascot mood={stunned ? "irritated" : "happy"} size={64} />
              </div>
            </div>
          </div>

          {gameState.phase === "idle" ? (
            <div className="absolute inset-0 flex items-center justify-center bg-white/20 backdrop-blur-[2px]">
              <GlassButton size="lg" onClick={handleStart}>
                {t.zenCatchStart}
              </GlassButton>
            </div>
          ) : null}

          {gameState.phase === "finished" ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white/35 px-4 backdrop-blur-sm">
              <p className="text-center text-sm font-semibold text-amber-800/90">
                {t.zenCatchGameOverSun}
              </p>
              <p className="text-2xl font-bold text-sip-950 sm:text-3xl">
                {format(t.zenCatchScore, { score: gameState.score })}
              </p>
              <p className="text-sm font-medium text-sip-700/75">
                {format(t.zenCatchBest, { best: highScore })}
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <GlassButton size="sm" onClick={handlePlayAgain}>
                  {t.zenCatchPlayAgain}
                </GlassButton>
                <GlassButton size="sm" variant="secondary" onClick={onClose}>
                  {t.zenCatchClose}
                </GlassButton>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
