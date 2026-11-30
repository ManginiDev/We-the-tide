import { Decimal } from '../num';

/**
 * JSON can't hold Decimals, so they are tagged as { $d: "1.5e300" } in saves.
 * Decimal.toJSON runs before any JSON replacer, so we walk the tree ourselves.
 */
export function encode(value: unknown): unknown {
  if (value instanceof Decimal) return { $d: value.toString() };
  if (Array.isArray(value)) return value.map(encode);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, encode(v)]));
  }
  return value;
}

export function decode(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(decode);
  if (value && typeof value === 'object') {
    const obj = value as Record<string, unknown>;
    if (typeof obj.$d === 'string' && Object.keys(obj).length === 1) return new Decimal(obj.$d);
    return Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, decode(v)]));
  }
  return value;
}

const isPlainObject = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === 'object' && !Array.isArray(v) && !(v instanceof Decimal);

/** Saved values win; fields missing from old saves fall back to defaults. */
export function mergeDefaults<T>(defaults: T, saved: unknown): T {
  if (saved === undefined) return defaults;
  if (!isPlainObject(defaults) || !isPlainObject(saved)) return saved as T;
  const out: Record<string, unknown> = { ...saved };
  for (const [k, v] of Object.entries(defaults)) out[k] = mergeDefaults(v, saved[k]);
  return out as T;
}
