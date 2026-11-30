<script lang="ts">
  import Button from '../Button/Button.svelte';
  import Num from '../Num/Num.svelte';
  import Panel from '../Panel/Panel.svelte';
  import Tabs from '../Tabs/Tabs.svelte';

  let { slug, mono, note = '' }: { slug: string; mono: string; note?: string } = $props();

  let selected = $state<string>();

  const tabs = $derived([
    { id: `font-${slug}-one`, label: 'Tab one' },
    { id: `font-${slug}-two`, label: 'Tab two' },
  ]);
  const active = $derived(selected ?? `font-${slug}-one`);

  const resources = [
    { name: 'Resource A', value: 1234, rate: 2.5 },
    { name: 'Resource B', value: 5.6e6, rate: 118 },
    { name: 'Resource C', value: 42.3, rate: -0.4 },
    { name: 'Resource D', value: 1e12, rate: 7.77e4 },
  ];

  const breakdown = [
    { name: 'Source A', value: '+2.50/s' },
    { name: 'Source B', value: '+11.00/s' },
    { name: 'Modifier A', value: '×1.20' },
    { name: 'Modifier B', value: '×0.85' },
  ];
</script>

<article
  class="flex min-w-0 flex-col overflow-hidden rounded-box border border-base-300 bg-base-100 font-sans text-base-content"
  style:--font-sans="'Inter', sans-serif"
  style:--font-display="'Space Grotesk', sans-serif"
  style:--font-mono="'{mono}', monospace"
  data-testid="font-preview-{slug}"
>
  <header class="flex flex-wrap items-baseline justify-between gap-2 border-b border-base-300 bg-base-200 px-3 py-2">
    <h3 class="font-display text-lg font-bold">{mono}</h3>
    <span class="text-xs opacity-60">{note}</span>
  </header>

  <div class="flex flex-col gap-3 p-3">
    <div class="font-mono text-lg" data-testid="font-glyphs-{slug}">
      <p>0123456789</p>
      <p>Il1 O0</p>
    </div>

    <div class="overflow-x-auto">
      <table class="table table-xs" data-testid="font-table-{slug}">
        <thead>
          <tr><th>Resource</th><th class="text-right">Amount</th><th class="text-right">Rate</th></tr>
        </thead>
        <tbody>
          {#each resources as resource (resource.name)}
            <tr>
              <td class="whitespace-nowrap">{resource.name}</td>
              <td class="text-right font-mono"><Num value={resource.value} /></td>
              <td class="whitespace-nowrap text-right font-mono {resource.rate < 0 ? 'text-error' : 'text-primary'}">
                <Num value={resource.rate} sign />/s
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>

    <Panel testid="font-breakdown-{slug}">
      <h4 class="font-display text-sm font-semibold">Rate breakdown</h4>
      <dl class="flex flex-col gap-1 text-xs">
        {#each breakdown as line (line.name)}
          <div class="flex justify-between gap-4">
            <dt>{line.name}</dt>
            <dd class="font-mono">{line.value}</dd>
          </div>
        {/each}
        <div class="flex justify-between gap-4 border-t border-base-300 pt-1">
          <dt>Total</dt>
          <dd class="font-mono text-primary">+13.77/s</dd>
        </div>
      </dl>
    </Panel>

    <Tabs {tabs} bind:active={() => active, (next) => (selected = next)} />

    <Panel testid="font-panel-{slug}">
      <h4 class="font-display text-sm font-semibold">{active === `font-${slug}-one` ? 'Tab one' : 'Tab two'}</h4>
      <div class="flex flex-wrap items-center gap-2">
        <Button data-testid="font-action-{slug}">Action <span class="font-mono">×10</span></Button>
        <Button disabled data-testid="font-disabled-{slug}">Disabled</Button>
        <Button variant="error" data-testid="font-danger-{slug}">Danger</Button>
      </div>
    </Panel>

    <ol class="flex flex-col gap-1 text-xs" data-testid="font-log-{slug}">
      {#each ['00:03:17', '00:02:08', '00:01:41'] as time (time)}
        <li class="flex gap-2"><span class="font-mono opacity-60">{time}</span><span>Something happened.</span></li>
      {/each}
    </ol>
  </div>
</article>
