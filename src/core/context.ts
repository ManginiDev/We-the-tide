import type { GameState } from './state';

export type LogParams = Record<string, string | number>;

/** What systems, actions and resets get to work with. */
export interface Ctx {
  state: GameState;
  /** Seeded random number in [0, 1). */
  random: () => number;
  /** Add a message (i18n key) to the game log. */
  log: (key: string, params?: LogParams) => void;
}
