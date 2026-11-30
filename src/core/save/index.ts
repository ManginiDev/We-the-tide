import LZString from 'lz-string';
import * as v from 'valibot';
import { allSlices, createState, type GameState } from '../state';
import { decode, encode, mergeDefaults } from './codec';
import { migrate, SAVE_VERSION, type RawSave } from './migrations';
import { SaveSchema } from './schema';

export { SAVE_VERSION };

export const STORAGE_KEY = 'we-the-tide:save';
export const BACKUP_KEY = 'we-the-tide:save:backup';

export type LoadResult = { ok: true; state: GameState } | { ok: false; error: string };

/** State → compressed string (also what players export). */
export function serialize(state: GameState, now = Date.now()): string {
  const envelope = { version: SAVE_VERSION, savedAt: now, lastTick: state.lastTick, data: encode(state.data) };
  return LZString.compressToBase64(JSON.stringify(envelope));
}

export function deserialize(text: string): LoadResult {
  const json = LZString.decompressFromBase64(text.trim());
  if (!json) return { ok: false, error: 'Not a valid save string' };

  let raw: RawSave;
  try {
    raw = JSON.parse(json);
  } catch {
    return { ok: false, error: 'Save is not valid JSON' };
  }
  if (typeof raw?.version !== 'number') return { ok: false, error: 'Save has no version' };
  if (raw.version > SAVE_VERSION) return { ok: false, error: `Save is from a newer version (v${raw.version})` };

  try {
    raw = migrate(raw);
  } catch (e) {
    return { ok: false, error: `Migration failed: ${(e as Error).message}` };
  }

  const parsed = v.safeParse(SaveSchema, raw);
  if (!parsed.success) return { ok: false, error: `Invalid save: ${v.summarize(parsed.issues)}` };

  // Start from fresh defaults so new slices/fields appear in old saves.
  const state = createState(parsed.output.lastTick);
  const data = decode(parsed.output.data) as GameState['data'];
  for (const slice of allSlices()) {
    state.data[slice.scope][slice.id] = mergeDefaults(slice.init(), data[slice.scope]?.[slice.id]);
  }
  return { ok: true, state };
}

type Storage = Pick<globalThis.Storage, 'getItem' | 'setItem'>;

export function saveToStorage(state: GameState, storage: Storage): void {
  storage.setItem(STORAGE_KEY, serialize(state));
}

/** null state = no save yet. A broken save is copied to BACKUP_KEY before anything overwrites it. */
export function loadFromStorage(storage: Storage): { state: GameState | null; error?: string } {
  const text = storage.getItem(STORAGE_KEY);
  if (!text) return { state: null };
  const result = deserialize(text);
  if (result.ok) return { state: result.state };
  storage.setItem(BACKUP_KEY, text);
  return { state: null, error: result.error };
}
