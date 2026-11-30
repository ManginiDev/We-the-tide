import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';

const root = import.meta.dirname;

export default defineConfig(({ command }) => ({
  // GitHub Pages serves the game from /We-the-tide/ (case-sensitive).
  base: command === 'build' ? '/We-the-tide/' : '/',
  plugins: [tailwindcss(), svelte()],
  resolve: {
    alias: { $src: resolve(root, 'src') },
  },
  build: {
    rollupOptions: {
      input: {
        game: resolve(root, 'index.html'),
        wiki: resolve(root, 'wiki.html'),
        // components.html is dev-only: served by `vite` but not built.
      },
    },
  },
}));
