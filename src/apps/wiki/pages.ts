import type { Component } from 'svelte';
import type { GameState } from '$src/core/state';

export interface WikiMeta {
  section: string;
  title: string;
  order: number;
}

export interface WikiPage extends WikiMeta {
  id: string;
  component: Component<{ state: GameState }>;
}

type WikiModule = { default: Component<{ state: GameState }>; meta: WikiMeta };

// Every *.wiki.svelte file in the project becomes a page. No manual registration.
const modules = import.meta.glob<WikiModule>('/src/**/*.wiki.svelte', { eager: true });

export const pages: WikiPage[] = Object.entries(modules)
  .map(([path, mod]) => ({
    id: path.split('/').pop()!.replace('.wiki.svelte', '').toLowerCase(),
    component: mod.default,
    ...mod.meta,
  }))
  .sort((a, b) => a.order - b.order);

export const sections = [...new Set(pages.map((p) => p.section))];
