/** Core mechanics, exercised with test-only definitions (not game content). */
import { describe, expect, test } from 'bun:test';
import { Engine } from '$src/core/engine';
import { defineModifier } from '$src/core/modifiers';
import { D } from '$src/core/num';
import { defineReset } from '$src/core/resets';
import { amount, capTarget, defineResource, gain, rateTarget, spend } from '$src/core/resources';

defineResource({ id: 'test.item', scope: 'run', baseCap: 100 });
defineResource({ id: 'test.token', scope: 'prestige' });
defineModifier({ id: 'test.rate', target: rateTarget('test.item'), op: 'add', value: () => 2, label: 'test' });
defineModifier({ id: 'test.cap', target: capTarget('test.item'), op: 'add', value: () => 50, label: 'test' });
defineReset({
  id: 'test.reset',
  wipes: 'run',
  currency: 'test.token',
  requires: (s) => amount(s, 'test.item').gte(10),
  gain: () => D(3),
});

describe('resources', () => {
  test('production follows modifiers and stops at the cap', () => {
    const e = new Engine();
    e.simulate(10_000);
    expect(amount(e.state, 'test.item').toNumber()).toBeCloseTo(20);
    e.simulate(3600_000);
    expect(amount(e.state, 'test.item').toNumber()).toBe(150);
  });

  test('cannot spend more than owned', () => {
    expect(spend(new Engine().state, { 'test.item': D(1) })).toBe(false);
  });
});

describe('resets', () => {
  test('refused until requirements are met', () => {
    expect(new Engine().reset('test.reset')).toBe(false);
  });

  test('wipes the run scope and grants the currency', () => {
    const e = new Engine();
    gain(e.state, 'test.item', 10);
    expect(e.reset('test.reset')).toBe(true);
    expect(amount(e.state, 'test.item').toNumber()).toBe(0);
    expect(amount(e.state, 'test.token').toNumber()).toBe(3);
  });
});
