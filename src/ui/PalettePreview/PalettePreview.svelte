<script lang="ts">
  import Button from '../Button/Button.svelte';
  import Num from '../Num/Num.svelte';
  import Panel from '../Panel/Panel.svelte';
  import Tabs from '../Tabs/Tabs.svelte';

  let { id, letter, name }: { id: string; letter: string; name: string } = $props();

  let selected = $state<string>();

  const tabs = $derived([
    { id: `palette-${id}-one`, label: 'Tab one' },
    { id: `palette-${id}-two`, label: 'Tab two' },
  ]);
  const active = $derived(selected ?? `palette-${id}-one`);

  const resources = [
    { name: 'Resource A', value: 1234, rate: 2.5 },
    { name: 'Resource B', value: 5.6e6, rate: 118 },
    { name: 'Resource C', value: 42.3, rate: -0.4 },
  ];

  const variants = ['primary', 'secondary', 'accent', 'ghost', 'outline', 'error'] as const;
  const tones = ['primary', 'error'] as const;
  const styles = [
    { id: 'soft', cls: 'btn-soft' },
    { id: 'outline', cls: 'btn-outline' },
  ];
  const bars = [
    { id: 'hope', label: 'Hope', value: 64, cls: 'progress-primary' },
    { id: 'threat', label: 'Threat', value: 38, cls: 'progress-error' },
  ];
  const badges = [
    { label: 'Success', cls: 'badge-success' },
    { label: 'Warning', cls: 'badge-warning' },
    { label: 'Error', cls: 'badge-error' },
    { label: 'Info', cls: 'badge-info' },
  ];
</script>

<article
  class="flex min-w-0 flex-col overflow-hidden rounded-box border border-base-300 bg-base-100 text-base-content"
  data-palette={id}
  data-testid="palette-preview-{id}"
>
  <header class="border-b border-base-300 bg-base-200 px-3 py-2">
    <h3 class="font-display text-lg font-bold">{letter}. {name}</h3>
  </header>

  <div class="flex flex-col gap-3 p-3">
    <Panel testid="palette-resources-{id}">
      <h4 class="font-display text-sm font-semibold">Resources</h4>
      <ul class="flex flex-col gap-1 text-sm">
        {#each resources as resource (resource.name)}
          <li class="flex justify-between gap-4">
            <span>{resource.name}</span>
            <span class="flex gap-4">
              <Num value={resource.value} />
              <span class="w-20 text-right {resource.rate < 0 ? 'text-error' : 'text-primary'}">
                <Num value={resource.rate} sign />/s
              </span>
            </span>
          </li>
        {/each}
      </ul>
    </Panel>

    <Tabs {tabs} bind:active={() => active, (next) => (selected = next)} />

    <Panel testid="palette-panel-{id}">
      <h4 class="font-display text-sm font-semibold">{active === `palette-${id}-one` ? 'Tab one' : 'Tab two'}</h4>

      <div class="flex flex-wrap items-center gap-2" data-testid="palette-variants-{id}">
        {#each variants as variant (variant)}
          <Button {variant} data-testid="palette-button-{id}-{variant}">{variant}</Button>
        {/each}
        <Button disabled data-testid="palette-button-{id}-disabled">disabled</Button>
      </div>

      <div class="flex flex-wrap items-center gap-2" data-testid="palette-styles-{id}">
        {#each styles as style (style.id)}
          {#each tones as tone (tone)}
            <Button variant={tone} class={style.cls} data-testid="palette-button-{id}-{style.id}-{tone}">
              {style.id} {tone}
            </Button>
          {/each}
        {/each}
      </div>

      {#each bars as bar (bar.id)}
        <label class="flex flex-col gap-1 text-sm">
          <span class="flex justify-between gap-2">
            <span>{bar.label}</span>
            <span><Num value={bar.value} />%</span>
          </span>
          <progress
            class="progress w-full {bar.cls}"
            value={bar.value}
            max="100"
            data-testid="palette-{bar.id}-{id}"
          ></progress>
        </label>
      {/each}

      <div class="flex flex-wrap gap-2" data-testid="palette-badges-{id}">
        {#each badges as badge (badge.label)}
          <span class="badge {badge.cls}">{badge.label}</span>
        {/each}
      </div>
    </Panel>

    <Panel testid="palette-log-{id}">
      <h4 class="font-display text-sm font-semibold">Log</h4>
      <ol class="flex flex-col gap-1 text-sm">
        <li>Something happened.</li>
        <li class="text-success">Something happened.</li>
        <li class="text-warning">Something happened.</li>
        <li class="text-error">Something happened.</li>
      </ol>
    </Panel>
  </div>
</article>
