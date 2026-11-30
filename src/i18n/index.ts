import { en } from './en';

export type Params = Record<string, string | number>;

let strings: Record<string, string> = en;

/** Switch language. Missing keys fall back to English. */
export function setLocale(dict: Record<string, string>): void {
  strings = { ...en, ...dict };
}

/** t('log.offline', { time: '5m' }) fills {time}. Unknown keys render as the key. */
export function t(key: string, params?: Params): string {
  const s = strings[key] ?? key;
  return params ? s.replace(/\{(\w+)\}/g, (m, k: string) => String(params[k] ?? m)) : s;
}

export const hasKey = (key: string): boolean => key in strings;
