import type { Ctx } from './context';
import type { Decimal } from './num';
import { createRegistry } from './registry';
import { getResource, gain as gainResource } from './resources';
import { scopeIndex, scopesUpTo, type Scope } from './scopes';
import { initScope, type GameState } from './state';

/**
 * A prestige layer, declared as data.
 * Resetting wipes every scope up to `wipes`, then grants `currency`.
 */
export interface ResetDef {
  id: string;
  wipes: Scope;
  /** Resource id granted on reset. Must outlive the wiped scopes. */
  currency: string;
  requires: (state: GameState) => boolean;
  gain: (state: GameState) => Decimal;
}

const resets = createRegistry<ResetDef>('reset');

export const getReset = (id: string) => resets.get(id);
export const allResets = () => resets.all();

export function defineReset(def: ResetDef): ResetDef {
  const currency = getResource(def.currency);
  if (scopeIndex(currency.scope) <= scopeIndex(def.wipes)) {
    throw new Error(`Reset ${def.id}: currency ${def.currency} would be wiped by its own reset`);
  }
  return resets.add(def);
}

export function performReset(ctx: Ctx, id: string): boolean {
  const def = resets.get(id);
  if (!def.requires(ctx.state)) return false;
  const amount = def.gain(ctx.state);
  for (const scope of scopesUpTo(def.wipes)) initScope(ctx.state, scope);
  gainResource(ctx.state, def.currency, amount);
  ctx.log(`reset.${id}.done`, { amount: amount.toString() });
  return true;
}
