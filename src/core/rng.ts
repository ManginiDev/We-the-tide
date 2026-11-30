import { defineSlice, type GameState } from './state';

/** Seeded RNG state lives in the save, so simulations and fixtures are reproducible. */
export const meta = defineSlice({
  id: 'meta',
  scope: 'permanent',
  init: () => ({ rngState: 0x2f6b7a1d }),
});

export function seed(state: GameState, n: number): void {
  meta.get(state).rngState = n >>> 0;
}

/** mulberry32: small, fast, good enough for game events. */
export function nextRandom(state: GameState): number {
  const m = meta.get(state);
  m.rngState = (m.rngState + 0x6d2b79f5) >>> 0;
  let t = m.rngState;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
