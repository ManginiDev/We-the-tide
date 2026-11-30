import type { Ctx } from './context';
import { createRegistry } from './registry';

/** A player-triggered command. Also the public scripting surface (window.game.do). */
export interface ActionDef {
  id: string;
  run: (ctx: Ctx, ...args: never[]) => boolean;
}

const actions = createRegistry<ActionDef>('action');

export function defineAction<A extends unknown[]>(def: {
  id: string;
  run: (ctx: Ctx, ...args: A) => boolean;
}): ActionDef {
  return actions.add(def as unknown as ActionDef);
}

export const getAction = (id: string) => actions.get(id);
export const hasAction = (id: string) => actions.has(id);
export const allActions = () => actions.all();
