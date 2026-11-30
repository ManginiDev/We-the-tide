import { allActions } from './actions';
import type { Engine } from './engine';
import { allResets, getReset } from './resets';
import { allResources, amount, cap, rate } from './resources';
import { deserialize, serialize } from './save';

/**
 * The public scripting API, exposed as window.game.
 * Players are free to script, automate and cheat — this is intended.
 * Bump API_VERSION on breaking changes and note them in the changelog.
 */
export const API_VERSION = 1;

export function createApi(engine: Engine) {
  return {
    apiVersion: API_VERSION,
    engine,
    get state() {
      return engine.state;
    },
    /** Run any action: game.do(actionId, ...args) */
    do: (actionId: string, ...args: unknown[]) => engine.do(actionId, ...args),
    actions: () => allActions().map((a) => a.id),
    resources: () =>
      Object.fromEntries(
        allResources().map((r) => [
          r.id,
          {
            amount: amount(engine.state, r.id),
            cap: cap(engine.state, r.id),
            rate: rate(engine.state, r.id).total,
          },
        ]),
      ),
    resets: () =>
      allResets().map((r) => ({ id: r.id, available: r.requires(engine.state), gain: r.gain(engine.state) })),
    reset: (resetId: string) => (getReset(resetId) ? engine.reset(resetId) : false),
    setSpeed: (multiplier: number) => {
      engine.speed = multiplier;
    },
    export: () => serialize(engine.state),
    import: (text: string) => {
      const result = deserialize(text);
      if (result.ok) engine.replaceState(result.state);
      return result;
    },
    subscribe: engine.subscribe,
  };
}

export type GameApi = ReturnType<typeof createApi>;

declare global {
  interface Window {
    game?: GameApi;
  }
}
