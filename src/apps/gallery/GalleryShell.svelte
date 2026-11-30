<script lang="ts">
  import type { Component } from 'svelte';
  import { t } from '$src/i18n';
  import ThemeToggle from '$src/ui/ThemeToggle/ThemeToggle.svelte';

  type DemoModule = { default: Component; meta: { title: string; order: number } };

  // Every *.demo.svelte under src/ui shows up here automatically.
  const modules = import.meta.glob<DemoModule>('/src/ui/**/*.demo.svelte', { eager: true });
  const demos = Object.values(modules)
    .map((m) => ({ ...m.meta, component: m.default }))
    .sort((a, b) => a.order - b.order);
</script>

<div class="min-h-screen bg-base-100 p-6 text-base-content" data-testid="gallery-shell">
  <header class="mb-6 flex items-center justify-between">
    <h1 class="text-2xl font-bold">Components</h1>
    <ThemeToggle label={t('ui.toggleTheme')} />
  </header>

  <div class="flex flex-col gap-8">
    {#each demos as demo (demo.title)}
      <section id={demo.title.toLowerCase()}>
        <h2 class="mb-3 border-b border-base-300 pb-1 text-lg font-semibold">{demo.title}</h2>
        <demo.component />
      </section>
    {/each}
  </div>
</div>
