export type Theme = 'midnight' | 'ledger';

const KEY = 'we-the-tide:theme';
const listeners = new Set<(theme: Theme) => void>();

function stored(): Theme | null {
  try {
    const value = localStorage.getItem(KEY);
    return value === 'midnight' || value === 'ledger' ? value : null;
  } catch {
    return null;
  }
}

function preferred(): Theme {
  return matchMedia('(prefers-color-scheme: light)').matches ? 'ledger' : 'midnight';
}

function apply(theme: Theme): void {
  document.documentElement.setAttribute('data-theme', theme);
  for (const listener of listeners) listener(theme);
}

export function currentTheme(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'ledger' ? 'ledger' : 'midnight';
}

export function initTheme(): void {
  apply(stored() ?? preferred());
}

export function toggleTheme(): void {
  const next: Theme = currentTheme() === 'midnight' ? 'ledger' : 'midnight';
  apply(next);
  try {
    localStorage.setItem(KEY, next);
  } catch {
    return;
  }
}

export function onThemeChange(listener: (theme: Theme) => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
