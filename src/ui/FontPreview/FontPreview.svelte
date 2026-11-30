<script lang="ts">
  import Button from '../Button/Button.svelte';
  import Num from '../Num/Num.svelte';
  import Panel from '../Panel/Panel.svelte';
  import Tabs from '../Tabs/Tabs.svelte';
  import Tooltip from '../Tooltip/Tooltip.svelte';

  let {
    set,
    name,
    sans,
    display,
    mono,
  }: { set: string; name: string; sans: string; display: string; mono: string } = $props();

  const id = $derived(set.toLowerCase());

  let selected = $state<string>();

  const tabs = $derived([
    { id: `font-${id}-one`, label: 'Tab one' },
    { id: `font-${id}-two`, label: 'Tab two' },
  ]);
  const active = $derived(selected ?? `font-${id}-one`);

  const resources = [
    { name: 'Resource A', value: 1234, rate: 2.5 },
    { name: 'Resource B', value: 5.6e6, rate: 12 },
    { name: 'Resource C', value: 42.3, rate: -0.4 },
  ];
</script>

<div
  class="overflow-hidden rounded-box border border-base-300 bg-base-100 font-sans text-base-content"
  style:--font-sans="'{sans}', sans-serif"
  style:--font-display="'{display}', sans-serif"
  style:--font-mono="'{mono}', monospace"
  data-testid="font-preview-{id}"
>
  <header class="flex flex-wrap items-baseline justify-between gap-2 border-b border-base-300 bg-base-200 px-4 py-3">
    <h2 class="font-display text-2xl font-bold">{set}. {name}</h2>
    <dl class="flex flex-wrap gap-x-4 gap-y-1 text-sm" data-testid="font-names-{id}">
      <div class="flex gap-1"><dt class="opacity-60">UI</dt><dd class="font-sans">{sans}</dd></div>
      <div class="flex gap-1"><dt class="opacity-60">Headings</dt><dd class="font-display">{display}</dd></div>
      <div class="flex gap-1"><dt class="opacity-60">Numbers</dt><dd class="font-mono">{mono}</dd></div>
    </dl>
  </header>

  <div class="grid gap-3 p-3 md:grid-cols-[12rem_minmax(0,1fr)] lg:grid-cols-[12rem_minmax(0,1fr)_14rem]">
    <Panel testid="font-resources-{id}">
      <h3 class="font-display text-base font-semibold">Resources</h3>
      <ul class="flex flex-col gap-1 text-sm">
        {#each resources as resource (resource.name)}
          <li class="flex items-baseline justify-between gap-2">
            <span>{resource.name}</span>
            <span class="flex flex-col items-end font-mono">
              <Num value={resource.value} />
              <span class="text-xs {resource.rate < 0 ? 'text-error' : 'text-primary'}">
                <Num value={resource.rate} sign />/s
              </span>
            </span>
          </li>
        {/each}
      </ul>
    </Panel>

    <main class="flex min-w-0 flex-col gap-3">
      <Tabs {tabs} bind:active={() => active, (next) => (selected = next)} />

      <Panel testid="font-panel-{id}">
        <h3 class="font-display text-lg font-semibold">{active === `font-${id}-one` ? 'Tab one' : 'Tab two'}</h3>
        <p class="text-sm">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
          consequat.
        </p>

        <div class="flex flex-col gap-1 text-lg" data-testid="font-glyphs-{id}">
          <p>0123456789 Il1 O0</p>
          <p class="font-display font-semibold">0123456789 Il1 O0</p>
          <p class="font-mono">0123456789 Il1 O0</p>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <Button data-testid="font-action-{id}">Action</Button>
          <Button disabled data-testid="font-disabled-{id}">Disabled</Button>
          <Button variant="error" data-testid="font-danger-{id}">Danger</Button>
          <Tooltip placement="bottom">
            {#snippet content()}
              <div class="font-display text-sm font-semibold">Resource A</div>
              <div class="flex justify-between gap-4"><span>Source A</span><span class="font-mono">+3.0/s</span></div>
              <div class="flex justify-between gap-4">
                <span>Source B</span><span class="font-mono text-error">-0.5/s</span>
              </div>
            {/snippet}
            <Button variant="outline" data-testid="font-rate-{id}">Rate</Button>
          </Tooltip>
        </div>
      </Panel>
    </main>

    <Panel class="md:col-span-2 lg:col-span-1" testid="font-log-{id}">
      <h3 class="font-display text-base font-semibold">Log</h3>
      <ol class="flex flex-col gap-1 text-sm">
        {#each ['00:03', '00:02', '00:01'] as time (time)}
          <li class="flex gap-2"><span class="font-mono opacity-60">{time}</span><span>Something happened.</span></li>
        {/each}
      </ol>
    </Panel>
  </div>
</div>
