<script lang="ts">
  import type { Engine } from '$src/core/engine';
  import { allResources, amount, cap, rate } from '$src/core/resources';
  import { t } from '$src/i18n';
  import Num from '$src/ui/Num/Num.svelte';
  import { createTicker } from '$src/ui/reactive/ticker';
  import Tooltip from '$src/ui/Tooltip/Tooltip.svelte';

  let { engine }: { engine: Engine } = $props();
  const tick = createTicker((onChange) => engine.subscribe(onChange));

  const rows = $derived.by(() => {
    tick();
    const s = engine.state;
    return allResources()
      .map((r) => ({ id: r.id, amount: amount(s, r.id), cap: cap(s, r.id), rate: rate(s, r.id) }))
      .filter((r) => r.amount.gt(0) || !r.rate.total.eq(0));
  });
</script>

<h2 class="mb-2 text-xs font-semibold uppercase tracking-wide opacity-60">{t('ui.resources')}</h2>
<ul class="flex flex-col gap-1">
  {#each rows as r (r.id)}
    <li data-testid="resource-{r.id}">
      <Tooltip class="w-full">
        {#snippet content()}
          <div class="mb-1 font-semibold">{t(`resource.${r.id}.name`)}</div>
          {#if r.rate.parts.length === 0}
            <div class="opacity-60">{t('ui.noProduction')}</div>
          {/if}
          {#each r.rate.parts as p (p.id)}
            <div class="flex justify-between gap-4">
              <span>{t(p.label)}</span>
              <span>{#if p.op === 'add'}<Num value={p.value} sign />/s{:else}×<Num value={p.value} />{/if}</span>
            </div>
          {/each}
        {/snippet}
        <div class="flex w-full items-baseline justify-between gap-2 rounded px-1 text-sm hover:bg-base-300">
          <span>{t(`resource.${r.id}.name`)}</span>
          <span class="text-right">
            <Num value={r.amount} class="font-semibold" />{#if r.cap}<span class="opacity-50"><span class="mx-1">/</span><Num value={r.cap} /></span>{/if}
            {#if !r.rate.total.eq(0)}<div class="text-xs opacity-60"><Num value={r.rate.total} sign />{t('ui.perSecond')}</div>{/if}
          </span>
        </div>
      </Tooltip>
    </li>
  {/each}
</ul>
