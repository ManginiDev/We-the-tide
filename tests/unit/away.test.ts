import { describe, expect, test } from 'bun:test';
import { AWAY_AFTER_MS, MAX_AWAY_MS, bankedMs } from '$src/core/away';
import { Engine } from '$src/core/engine';
import { defineModifier } from '$src/core/modifiers';
import { amount, defineResource, rateTarget } from '$src/core/resources';
import { deserialize, serialize } from '$src/core/save';

defineResource({ id: 'test.away', scope: 'run' });
defineModifier({ id: 'test.away.rate', target: rateTarget('test.away'), op: 'add', value: () => 1, label: 'test' });

const after = (e: Engine, ms: number) => e.catchUp(e.state.lastTick + ms);

describe('time away', () => {
  test('a short gap is simulated and banks nothing', () => {
    const e = new Engine();
    expect(after(e, 10_000)).toBe(0);
    expect(amount(e.state, 'test.away').toNumber()).toBeCloseTo(10);
    expect(bankedMs(e.state)).toBe(0);
  });

  test('a long gap is banked and nothing runs', () => {
    const e = new Engine();
    expect(after(e, AWAY_AFTER_MS)).toBe(AWAY_AFTER_MS);
    expect(amount(e.state, 'test.away').toNumber()).toBe(0);
    expect(bankedMs(e.state)).toBe(AWAY_AFTER_MS);
  });

  test('absences add up, each one capped', () => {
    const e = new Engine();
    after(e, MAX_AWAY_MS * 3);
    after(e, AWAY_AFTER_MS);
    expect(bankedMs(e.state)).toBe(MAX_AWAY_MS + AWAY_AFTER_MS);
  });

  test('game speed does not change what is banked', () => {
    const e = new Engine();
    e.speed = 100;
    after(e, AWAY_AFTER_MS);
    expect(bankedMs(e.state)).toBe(AWAY_AFTER_MS);
  });

  test('a clock moved backwards banks nothing', () => {
    const e = new Engine();
    after(e, -AWAY_AFTER_MS);
    expect(bankedMs(e.state)).toBe(0);
  });

  test('banked time survives a save', () => {
    const e = new Engine();
    after(e, AWAY_AFTER_MS);
    const loaded = deserialize(serialize(e.state));
    expect(loaded.ok && bankedMs(loaded.state)).toBe(AWAY_AFTER_MS);
  });
});
