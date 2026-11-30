<script lang="ts">
  import type { Engine } from '$src/core/engine';
  import { t } from '$src/i18n';
  import { createTicker } from '$src/ui/reactive/ticker';

  let { engine }: { engine: Engine } = $props();
  const tick = createTicker((onChange) => engine.subscribe(onChange));
  const messages = $derived.by(() => (tick(), engine.messages));
</script>

<h2 class="mb-2 text-xs font-semibold uppercase tracking-wide opacity-60">{t('ui.log')}</h2>
<ul class="flex flex-col gap-1 text-sm" data-testid="log">
  {#each messages as m (m.id)}
    <li class="border-l-2 border-primary/40 pl-2 opacity-90">{t(m.key, m.params)}</li>
  {/each}
</ul>
