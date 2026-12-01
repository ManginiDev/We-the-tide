export type Theme = 'undertow-dark' | 'undertow-light';

const KEY = 'we-the-tide:theme';
const listeners = new Set<(theme: Theme) => void>();

function stored(): Theme | null {
  try {
    const value = localStorage.getItem(KEY);
    return value === 'undertow-dark' || value === 'undertow-light' ? value : null;
  } catch {
    return null;
  }
}

function preferred(): Theme {
  return matchMedia('(prefers-color-scheme: light)').matches ? 'undertow-light' : 'undertow-dark';
}

function apply(theme: Theme): void {
  document.documentElement.setAttribute('data-theme', theme);
  for (const listener of listeners) listener(theme);
}

export function currentTheme(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'undertow-light' ? 'undertow-light' : 'undertow-dark';
}

export function initTheme(): void {
  apply(stored() ?? preferred());
}

export function toggleTheme(): void {
  const next: Theme = currentTheme() === 'undertow-dark' ? 'undertow-light' : 'undertow-dark';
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
