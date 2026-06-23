# Zen Catch — Mini-game spec

Bonus mode unlocked after **5 consecutive days** meeting the daily hydration goal.

## Concept

A **30-second zen arcade** session: move Sip (the droplet mascot) left and right to catch falling water drops. No hard game over — the round always ends when the timer hits zero.

## Unlock

| Rule | Detail |
| --- | --- |
| Condition | `goalStreak >= 5` |
| Streak | Consecutive calendar days with `dayTotalMl >= dailyGoalMl` |
| Today | Counts toward streak only if today's goal is already met |
| After unlock | Stays unlocked (persistent flag in localStorage) |
| Dev preview | Temporary dashboard button bypasses unlock for testing |

## Session

| Parameter | Value |
| --- | --- |
| Duration | No time limit — ends on 3 sun hits |
| Controls | Pointer drag, touch, or ← / → keys |
| Difficulty | Ramps over ~45s, then plateaus |
| Stun | 2 s per sun hit (no catch, no move); irritated face + shake |
| End screen | Final score + personal best (localStorage) |

## Entities

### Player (Sip)

- Fixed Y at bottom of playfield
- Horizontal position clamped to playfield width
- **Growth:** each caught water drop increases scale (`1.0 → ~1.75` cap)
- Hitbox grows with scale (slightly forgiving)

### Drops

| Type | Visual | On catch |
| --- | --- | --- |
| Water (~75% spawn) | Teardrop SVG | +1 score, grow Sip |
| Sun (~25% spawn) | Sun hazard SVG | Stun 2s; 3 hits end the run |

- Fall speed increases slightly over time (max cap)
- Spawn interval decreases slightly over time (min cap)
- Drops that leave the bottom without contact are removed silently
- While stunned, water drops pass through without being collected

### Hazard alternatives considered

- **Sun (chosen)** — dehydration; blocks Sip briefly
- Sponge — absorbs water
- Salt crystal — osmosis / dryness

## Scoring

- `score = max(0, waterCaught - coffeeCaught)`
- High score key: `sipwave-zen-catch-highscore-v1`
- Unlock flag key: `sipwave-zen-catch-unlocked-v1`

## UI flow

1. Dashboard shows streak `current / 5` when preview dev row visible
2. Tap **Preview Zen Catch** → fullscreen modal
3. Start screen: 30s label + brief hint + Start
4. Playing: timer, score, canvas/playfield
5. End: score, best, Play again / Close

## Tech

- Pure game logic in `src/lib/zen-catch/` (testable, no DOM)
- React canvas component `ZenCatchGame` + `ZenCatchModal`
- Streak logic in `src/lib/streak/`
- i18n keys in `translations.ts` (ES / EN / IT)

## Out of scope (v1)

- Syncing score to server
- Penalty for missed water drops
- Sound effects
- Haptic feedback
