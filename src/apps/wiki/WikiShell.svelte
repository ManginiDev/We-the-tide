<script lang="ts">
  import WavesHorizontal from '@lucide/svelte/icons/waves-horizontal';
  import type { GameState } from '$src/core/state';
  import { t } from '$src/i18n';
  import ThemeToggle from '$src/ui/ThemeToggle/ThemeToggle.svelte';
  import { pages, sections } from './pages';

  // Renamed locally: a variable called `state` clashes with the $state rune.
  let { state: gameState }: { state: GameState } = $props();

  let current = $state(location.hash.slice(2) || pages[0]?.id || '');
  addEventListener('hashchange', () => (current = location.hash.slice(2)));
  const page = $derived(pages.find((p) => p.id === current) ?? pages[0]);
</script>

<div class="grid min-h-screen grid-cols-1 grid-rows-[auto_1fr] bg-base-100 text-base-content md:grid-cols-[16rem_1fr] md:grid-rows-[1fr]" data-testid="wiki-shell">
  <nav class="border-r border-base-300 bg-base-200 p-4">
    <header class="mb-4 flex items-center justify-between gap-2">
      <a href={import.meta.env.BASE_URL} class="flex items-center gap-2 font-display text-lg font-bold text-primary" data-testid="wiki-home">
        <WavesHorizontal class="size-5 shrink-0" aria-hidden="true" data-testid="brand-icon" />
        {t('game.title')} — {t('ui.wiki')}
      </a>
      <ThemeToggle label={t('ui.toggleTheme')} />
    </header>
    {#each sections as section}
      <h2 class="mt-4 mb-1 text-xs font-semibold uppercase tracking-wide opacity-60">{section}</h2>
      <ul class="menu menu-sm w-full p-0">
        {#each pages.filter((p) => p.section === section) as p (p.id)}
          <li>
            <a href="#/{p.id}" class={page?.id === p.id ? 'menu-active' : ''} data-testid="wiki-nav-{p.id}">{p.title}</a>
          </li>
        {/each}
      </ul>
    {/each}
  </nav>

  <main class="p-6">
    {#if page}
      <page.component state={gameState} />
    {/if}
  </main>
</div>
