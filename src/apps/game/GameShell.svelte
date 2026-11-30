<script lang="ts">
  import type { Component } from 'svelte';
  import WavesHorizontal from '@lucide/svelte/icons/waves-horizontal';
  import type { Engine } from '$src/core/engine';
  import { t } from '$src/i18n';
  import Button from '$src/ui/Button/Button.svelte';
  import Tabs from '$src/ui/Tabs/Tabs.svelte';
  import ThemeToggle from '$src/ui/ThemeToggle/ThemeToggle.svelte';
  import DebugPanel from '$src/dev/DebugPanel.svelte';
  import MessageLog from './MessageLog.svelte';
  import ResourceList from './ResourceList.svelte';

  let { engine, save }: { engine: Engine; save: () => void } = $props();

  const tabs: { id: string; label: string; component: Component<{ engine: Engine }> }[] = [];

  let active = $state(location.hash.slice(1));
  $effect(() => {
    if (active) history.replaceState(null, '', `#${active}`);
  });
  const current = $derived(tabs.find((x) => x.id === active) ?? tabs[0]);

  const wikiUrl = `${import.meta.env.BASE_URL}wiki.html`;

  function manualSave() {
    save();
    engine.log('ui.saved');
  }
</script>

<!-- Evolve-style shell: top bar, resources | main | log -->
<div class="grid h-screen grid-rows-[auto_1fr] bg-base-100 text-base-content" data-testid="game-shell">
  <header class="navbar min-h-0 gap-2 border-b border-base-300 bg-base-200 px-4 py-2">
    <div class="flex-1">
      <span class="flex items-center gap-2 font-display text-lg font-bold text-primary">
        <WavesHorizontal class="size-5" aria-hidden="true" data-testid="brand-icon" />
        {t('game.title')}
      </span>
    </div>
    <Button size="xs" variant="ghost" data-testid="save" onclick={manualSave}>{t('ui.save')}</Button>
    <a class="btn btn-ghost btn-xs" href={wikiUrl} target="_blank" data-testid="wiki-link">{t('ui.wiki')}</a>
    <ThemeToggle label={t('ui.toggleTheme')} />
  </header>

  <div class="grid min-h-0 grid-cols-1 md:grid-cols-[14rem_1fr_18rem]">
    <aside class="overflow-y-auto border-r border-base-300 bg-base-200 p-3" data-testid="region-resources">
      <ResourceList {engine} />
      {#if import.meta.env.DEV}<DebugPanel {engine} />{/if}
    </aside>

    <main class="flex min-h-0 flex-col overflow-y-auto p-4" data-testid="region-main">
      <Tabs tabs={tabs.map(({ id, label }) => ({ id, label }))} bind:active />
      <div class="pt-4">
        {#if current}
          <current.component {engine} />
        {:else}
          <p class="text-sm opacity-60" data-testid="no-features">{t('ui.noFeatures')}</p>
        {/if}
      </div>
    </main>

    <aside class="overflow-y-auto border-l border-base-300 bg-base-200 p-3" data-testid="region-log">
      <MessageLog {engine} />
    </aside>
  </div>
</div>
