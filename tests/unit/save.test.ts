import { describe, expect, test } from 'bun:test';
import { Glob } from 'bun';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import LZString from 'lz-string';
import '$src/features';
import { Engine } from '$src/core/engine';
import { amount, defineResource, gain } from '$src/core/resources';
import { BACKUP_KEY, SAVE_VERSION, STORAGE_KEY, deserialize, loadFromStorage, serialize } from '$src/core/save';
import { mergeDefaults } from '$src/core/save/codec';

defineResource({ id: 'test.save', scope: 'run' });

const pack = (obj: unknown) => LZString.compressToBase64(JSON.stringify(obj));

describe('save round trip', () => {
  test('state survives serialize → deserialize', () => {
    const e = new Engine();
    gain(e.state, 'test.save', '1e400');
    const r = deserialize(serialize(e.state));
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(amount(r.state, 'test.save').toString()).toBe(amount(e.state, 'test.save').toString());
  });
});

describe('bad saves', () => {
  test('garbage text', () => expect(deserialize('not a save').ok).toBe(false));
  test('no version', () => expect(deserialize(pack({ data: {} })).ok).toBe(false));
  test('newer version', () => {
    const r = deserialize(pack({ version: SAVE_VERSION + 1, savedAt: 0, lastTick: 0, data: {} }));
    expect(r.ok).toBe(false);
  });
  test('schema mismatch', () => {
    const r = deserialize(pack({ version: SAVE_VERSION, savedAt: 0, lastTick: 'x', data: {} }));
    expect(r.ok).toBe(false);
  });

  test('a broken save is backed up', () => {
    const store = new Map<string, string>([[STORAGE_KEY, 'broken']]);
    const storage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) };
    const result = loadFromStorage(storage);
    expect(result.state).toBeNull();
    expect(result.error).toBeDefined();
    expect(store.get(BACKUP_KEY)).toBe('broken');
  });
});

describe('defaults', () => {
  test('fields missing from old saves are filled in', () => {
    expect(mergeDefaults({ a: 1, b: { c: 2, d: 3 } }, { b: { c: 5 } })).toEqual({ a: 1, b: { c: 5, d: 3 } });
  });
});

describe('fixture saves', () => {
  // Every save in tests/saves must keep loading forever. Add one per save version.
  const dir = resolve(import.meta.dir, '../saves');
  const fixtures = [...new Glob('*.txt').scanSync(dir)];

  test('there is at least one fixture per save version', () => {
    for (let v = 1; v <= SAVE_VERSION; v++) expect(fixtures.some((f) => f.startsWith(`v${v}-`))).toBe(true);
  });

  for (const file of fixtures) {
    test(`${file} loads`, () => {
      const r = deserialize(readFileSync(join(dir, file), 'utf8'));
      if (!r.ok) throw new Error(r.error);
    });
  }
});
