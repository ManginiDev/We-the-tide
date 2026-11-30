/**
 * Persistence scopes, from shortest to longest lived.
 * A reset that wipes scope X also wipes every scope before X.
 */
export const SCOPES = ['run', 'prestige', 'permanent'] as const;
export type Scope = (typeof SCOPES)[number];

export const scopeIndex = (s: Scope): number => SCOPES.indexOf(s);

/** Every scope wiped by a reset of `s` (inclusive). */
export const scopesUpTo = (s: Scope): Scope[] => SCOPES.slice(0, scopeIndex(s) + 1);
