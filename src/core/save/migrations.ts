/**
 * The save migration chain.
 *
 * migrations[i] upgrades a raw save from version i + 1 to i + 2.
 * An old save runs through every migration after its version, in order.
 *
 * Rules:
 * - Never edit or remove a migration that has shipped. Append a new one.
 * - Work on the raw (decoded JSON) save; don't import feature code.
 * - Add a fixture save for the new version under tests/saves/.
 */
// `any` on purpose: migrations deal with shapes that no longer exist in the code.
export type RawSave = { version: number; [key: string]: any };
export type Migration = (save: RawSave) => RawSave;

export const migrations: Migration[] = [
  // Example for the future:
  // (save) => { save.data.run['slice.id'].newField ??= 0; return save; },  // v1 → v2
];

export const SAVE_VERSION = migrations.length + 1;

export function migrate(save: RawSave): RawSave {
  let current = save;
  for (let v = current.version; v < SAVE_VERSION; v++) {
    const step = migrations[v - 1];
    if (!step) throw new Error(`Missing migration from v${v}`);
    current = { ...step(current), version: v + 1 };
  }
  return current;
}
