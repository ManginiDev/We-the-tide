import '$src/features';
import { Engine } from '$src/core/engine';
import { seed } from '$src/core/rng';
import type { GameState } from '$src/core/state';

export interface SimOptions {
  seconds: number;
  state?: GameState;
  /** The simulated player: called once per game second. */
  play?: (engine: Engine, second: number) => void;
}

/** Fast-forward the game, deterministically. Scenarios build on this. */
export function runSim({ seconds, state, play }: SimOptions): Engine {
  const engine = new Engine(state);
  seed(engine.state, 42);
  for (let s = 0; s < seconds; s++) {
    play?.(engine, s);
    engine.simulate(1000);
  }
  return engine;
}
