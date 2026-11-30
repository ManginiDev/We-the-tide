import { createRegistry } from './registry';
import { SCOPES, type Scope } from './scopes';

export type ScopeData = Record<string, unknown>;

export interface GameState {
  /** Real-world timestamp (ms) the simulation has reached. */
  lastTick: number;
  /** One bag of slices per persistence scope. */
  data: Record<Scope, ScopeData>;
}

export interface SliceDef<T> {
  id: string;
  scope: Scope;
  init: () => T;
}

export interface Slice<T> extends SliceDef<T> {
  get(state: GameState): T;
}

const slices = createRegistry<SliceDef<unknown>>('slice');

/** Declare a piece of state. Features call this at import time. */
export function defineSlice<T>(def: SliceDef<T>): Slice<T> {
  slices.add(def as SliceDef<unknown>);
  return { ...def, get: (state) => state.data[def.scope][def.id] as T };
}

export const allSlices = () => slices.all();

/** Reset every slice of one scope to its initial value. */
export function initScope(state: GameState, scope: Scope): void {
  state.data[scope] = {};
  for (const s of slices.all()) if (s.scope === scope) state.data[scope][s.id] = s.init();
}

export function createState(now = Date.now()): GameState {
  const state: GameState = { lastTick: now, data: { run: {}, prestige: {}, permanent: {} } };
  for (const scope of SCOPES) initScope(state, scope);
  return state;
}
