<script lang="ts">
  import type { Component } from 'svelte';
  import GalleryHorizontal from '@lucide/svelte/icons/gallery-horizontal';
  import Rows3 from '@lucide/svelte/icons/rows-3';
  import WavesHorizontal from '@lucide/svelte/icons/waves-horizontal';
  import type { Engine } from '$src/core/engine';
  import { t } from '$src/i18n';
  import Button from '$src/ui/Button/Button.svelte';
  import Tabs from '$src/ui/Tabs/Tabs.svelte';
  import ThemeToggle from '$src/ui/ThemeToggle/ThemeToggle.svelte';
  import DebugPanel from '$src/dev/DebugPanel.svelte';
  import { storedLayout, storeLayout } from './layout';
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

  const views = [
    { id: 'resources', label: 'ui.resources' },
    { id: 'main', label: 'ui.main' },
    { id: 'log', label: 'ui.log' },
  ];

  let layout = $state(storedLayout());
  const full = $derived(layout === 'full');
  const layoutLabel = $derived(t(full ? 'ui.stackedView' : 'ui.fullView'));
  let strip = $state<HTMLDivElement>();
  let focused = $state(0);
  let dragStart: number | undefined;

  function toggleLayout() {
    layout = full ? 'stacked' : 'full';
    focused = 0;
    strip?.scrollTo({ left: 0, top: 0 });
    storeLayout(layout);
  }

  function show(index: number) {
    if (!strip) return;
    const next = Math.max(0, Math.min(views.length - 1, index));
    strip.scrollTo({ left: next * strip.clientWidth, behavior: 'smooth' });
  }

  function trackFocus() {
    if (strip && full) focused = Math.round(strip.scrollLeft / strip.clientWidth);
  }

  function startDrag(event: PointerEvent) {
    dragStart = full && event.pointerType === 'mouse' ? event.clientX : undefined;
  }

  function endDrag(event: PointerEvent) {
    if (dragStart === undefined) return;
    const moved = event.clientX - dragStart;
    dragStart = undefined;
    if (Math.abs(moved) > 50) show(focused - Math.sign(moved));
  }

  const pane = $derived(full ? 'w-full shrink-0 snap-start snap-always overflow-y-auto' : 'shrink-0');
</script>

<!-- Evolve-style shell: top bar, resources | main | log -->
<div class="grid h-dvh grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto] bg-base-100 text-base-content" data-testid="game-shell">
  <header class="navbar min-h-0 gap-2 border-b border-base-300 bg-base-200 px-4 py-2">
    <div class="flex-1">
      <span class="flex items-center gap-2 font-display text-lg font-bold text-primary">
        <WavesHorizontal class="size-5" aria-hidden="true" data-testid="brand-icon" />
        {t('game.title')}
      </span>
    </div>
    <Button size="xs" variant="ghost" class="btn-square md:hidden" aria-label={layoutLabel} title={layoutLabel} data-testid="layout-toggle" onclick={toggleLayout}>
      {#if full}
        <Rows3 class="size-4" aria-hidden="true" />
      {:else}
        <GalleryHorizontal class="size-4" aria-hidden="true" />
      {/if}
    </Button>
    <Button size="xs" variant="ghost" data-testid="save" onclick={manualSave}>{t('ui.save')}</Button>
    <a class="btn btn-ghost btn-xs" href={wikiUrl} target="_blank" data-testid="wiki-link">{t('ui.wiki')}</a>
    <ThemeToggle label={t('ui.toggleTheme')} />
  </header>

  <div
    bind:this={strip}
    class="flex min-h-0 md:grid md:grid-cols-[14rem_minmax(0,1fr)_18rem] md:grid-rows-[minmax(0,1fr)] md:overflow-hidden {full
      ? 'snap-x snap-mandatory overflow-x-auto overflow-y-hidden [scrollbar-width:none] max-md:select-none'
      : 'flex-col overflow-y-auto'}"
    onscroll={trackFocus}
    onpointerdown={startDrag}
    onpointerup={endDrag}
    role="presentation"
    data-testid="regions"
    data-layout={layout}
  >
    <aside class="{pane} border-base-300 bg-base-200 p-3 max-md:border-b md:w-auto md:overflow-y-auto md:border-r" data-testid="region-resources">
      <ResourceList {engine} />
      {#if import.meta.env.DEV}<DebugPanel {engine} />{/if}
    </aside>

    <main class="{pane} flex min-h-0 grow flex-col p-4 md:w-auto md:overflow-y-auto" data-testid="region-main">
      <Tabs tabs={tabs.map(({ id, label }) => ({ id, label }))} bind:active />
      <div class="pt-4">
        {#if current}
          <current.component {engine} />
        {:else}
          <p class="text-sm opacity-60" data-testid="no-features">{t('ui.noFeatures')}</p>
        {/if}
      </div>
    </main>

    <aside class="{pane} border-base-300 bg-base-200 p-3 max-md:border-t md:w-auto md:overflow-y-auto md:border-l" data-testid="region-log">
      <MessageLog {engine} />
    </aside>
  </div>

  {#if full}
    <nav class="flex border-t border-base-300 bg-base-200 md:hidden" aria-label={t('ui.views')} data-testid="view-nav">
      {#each views as view, i (view.id)}
        <button
          type="button"
          class="btn btn-ghost btn-sm flex-1 {focused === i ? 'text-primary' : 'opacity-60'}"
          aria-current={focused === i}
          data-testid="view-nav-{view.id}"
          onclick={() => show(i)}
        >
          {t(view.label)}
        </button>
      {/each}
    </nav>
  {/if}
</div>
