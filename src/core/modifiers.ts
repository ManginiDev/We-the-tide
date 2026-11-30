import { D, ONE, ZERO, type Decimal, type NumLike } from './num';
import { createRegistry } from './registry';
import type { GameState } from './state';

/**
 * A declared effect on a named target, e.g. 'resource.<id>.rate'.
 * Features never touch each other: they only declare modifiers on targets.
 * Final value = (base + Σ add) × Π mult
 */
export interface ModifierDef {
  id: string;
  target: string;
  op: 'add' | 'mult';
  value: (state: GameState) => NumLike;
  /** i18n key shown in breakdown tooltips and the wiki. */
  label: string;
}

export interface BreakdownPart {
  id: string;
  label: string;
  op: 'add' | 'mult';
  value: Decimal;
}

export interface Breakdown {
  base: Decimal;
  parts: BreakdownPart[];
  total: Decimal;
}

const modifiers = createRegistry<ModifierDef>('modifier');
let byTarget: Map<string, ModifierDef[]> | null = null;

export function defineModifier(def: ModifierDef): ModifierDef {
  byTarget = null;
  return modifiers.add(def);
}

export function modifiersFor(target: string): ModifierDef[] {
  if (!byTarget) {
    byTarget = new Map();
    for (const m of modifiers.all()) byTarget.set(m.target, [...(byTarget.get(m.target) ?? []), m]);
  }
  return byTarget.get(target) ?? [];
}

export function compute(state: GameState, target: string, base: NumLike = ZERO): Breakdown {
  let add = ZERO;
  let mult = ONE;
  const parts: BreakdownPart[] = [];
  for (const m of modifiersFor(target)) {
    const value = D(m.value(state));
    if (m.op === 'add') {
      if (value.eq(0)) continue;
      add = add.add(value);
    } else {
      if (value.eq(1)) continue;
      mult = mult.mul(value);
    }
    parts.push({ id: m.id, label: m.label, op: m.op, value });
  }
  const b = D(base);
  return { base: b, parts, total: b.add(add).mul(mult) };
}

export const valueOf = (state: GameState, target: string, base: NumLike = ZERO): Decimal =>
  compute(state, target, base).total;
