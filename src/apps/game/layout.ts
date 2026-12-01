export type Layout = 'stacked' | 'full';

const KEY = 'we-the-tide:layout';

export function storedLayout(): Layout {
  try {
    return localStorage.getItem(KEY) === 'full' ? 'full' : 'stacked';
  } catch {
    return 'stacked';
  }
}

export function storeLayout(layout: Layout): void {
  try {
    localStorage.setItem(KEY, layout);
  } catch {
    return;
  }
}
