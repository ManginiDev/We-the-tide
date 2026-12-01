import { defineSlice, type GameState } from './state';

export const AWAY_AFTER_MS = 2 * 60 * 1000;
export const MAX_AWAY_MS = 24 * 3600 * 1000;

const away = defineSlice<{ banked: number }>({ id: 'core.away', scope: 'permanent', init: () => ({ banked: 0 }) });

export const bankedMs = (state: GameState): number => away.get(state).banked;

export function bankAway(state: GameState, gapMs: number): number {
  const ms = Math.min(gapMs, MAX_AWAY_MS);
  away.get(state).banked += ms;
  return ms;
}
