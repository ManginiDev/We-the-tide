import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';

const root = import.meta.dirname;

export default defineConfig(({ command }) => ({
  base: command === 'build' ? './' : '/',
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
