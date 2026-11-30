import { valueOf, compute, type Breakdown } from './modifiers';
import { Decimal, ZERO, type NumLike } from './num';
import { createRegistry } from './registry';
import { SCOPES, type Scope } from './scopes';
import { defineSlice, type GameState, type Slice } from './state';
import { defineSystem } from './systems';

/**
 * The resource ledger. Features declare resources; core stores and produces them.
 * Rates and caps come from modifiers on 'resource.<id>.rate' and 'resource.<id>.cap'.
 */
export interface ResourceDef {
  id: string;
  /** How long the stockpile survives resets. */
  scope: Scope;
  /** Omit for uncapped resources. */
  baseCap?: NumLike;
}

interface Ledger {
  amounts: Record<string, Decimal>;
  /** Total ever gained while this scope lived: run / prestige / all-time stats. */
  earned: Record<string, Decimal>;
}

const resources = createRegistry<ResourceDef>('resource');

const ledgers = Object.fromEntries(
  SCOPES.map((scope) => [
    scope,
    defineSlice<Ledger>({ id: `resources.${scope}`, scope, init: () => ({ amounts: {}, earned: {} }) }),
  ]),
) as Record<Scope, Slice<Ledger>>;

export const defineResource = (def: ResourceDef) => resources.add(def);
export const getResource = (id: string) => resources.get(id);
export const allResources = () => resources.all();

export const rateTarget = (id: string) => `resource.${id}.rate`;
export const capTarget = (id: string) => `resource.${id}.cap`;

export function amount(state: GameState, id: string): Decimal {
  return ledgers[getResource(id).scope].get(state).amounts[id] ?? ZERO;
}

/** Total gained during the given scope (defaults to this run). */
export function earned(state: GameState, id: string, scope: Scope = 'run'): Decimal {
  return ledgers[scope].get(state).earned[id] ?? ZERO;
}

export function cap(state: GameState, id: string): Decimal | null {
  const def = getResource(id);
  return def.baseCap === undefined ? null : valueOf(state, capTarget(id), def.baseCap);
}

export const rate = (state: GameState, id: string): Breakdown => compute(state, rateTarget(id));

/** Add (capped). Returns how much was actually added. */
export function gain(state: GameState, id: string, n: NumLike): Decimal {
  const ledger = ledgers[getResource(id).scope].get(state);
  const before = ledger.amounts[id] ?? ZERO;
  const max = cap(state, id);
  let after = before.add(n);
  if (max && after.gt(max)) after = before.gt(max) ? before : max;
  const added = after.sub(before);
  ledger.amounts[id] = after;
  if (added.gt(0)) {
    for (const scope of SCOPES) {
      const e = ledgers[scope].get(state).earned;
      e[id] = (e[id] ?? ZERO).add(added);
    }
  }
  return added;
}

export type Cost = Record<string, Decimal>;

export const canAfford = (state: GameState, cost: Cost): boolean =>
  Object.entries(cost).every(([id, n]) => amount(state, id).gte(n));

export function spend(state: GameState, cost: Cost): boolean {
  if (!canAfford(state, cost)) return false;
  for (const [id, n] of Object.entries(cost)) {
    ledgers[getResource(id).scope].get(state).amounts[id] = amount(state, id).sub(n);
  }
  return true;
}

defineSystem({
  id: 'resources.produce',
  order: 100,
  tick({ state }, dt) {
    for (const r of resources.all()) {
      const perSec = rate(state, r.id).total;
      if (perSec.eq(0)) continue;
      if (perSec.gt(0)) gain(state, r.id, perSec.mul(dt));
      else {
        const ledger = ledgers[r.scope].get(state);
        ledger.amounts[r.id] = Decimal.max(ZERO, amount(state, r.id).add(perSec.mul(dt)));
      }
    }
  },
});
