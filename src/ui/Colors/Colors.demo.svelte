<script module lang="ts">
  export const meta = { title: 'Colors', order: 0 };
</script>

<script lang="ts">
  const swatches = [
    { name: 'base-100', cls: 'bg-base-100 text-base-content' },
    { name: 'base-200', cls: 'bg-base-200 text-base-content' },
    { name: 'base-300', cls: 'bg-base-300 text-base-content' },
    { name: 'base-content', cls: 'bg-base-content text-base-100' },
    { name: 'primary', cls: 'bg-primary text-primary-content' },
    { name: 'secondary', cls: 'bg-secondary text-secondary-content' },
    { name: 'accent', cls: 'bg-accent text-accent-content' },
    { name: 'neutral', cls: 'bg-neutral text-neutral-content' },
    { name: 'info', cls: 'bg-info text-info-content' },
    { name: 'success', cls: 'bg-success text-success-content' },
    { name: 'warning', cls: 'bg-warning text-warning-content' },
    { name: 'error', cls: 'bg-error text-error-content' },
  ];
</script>

<ul class="grid max-w-3xl grid-cols-2 gap-2 sm:grid-cols-4" data-testid="demo-colors">
  {#each swatches as swatch (swatch.name)}
    <li
      class="flex flex-col gap-1 rounded-box border border-base-content/20 p-3 {swatch.cls}"
      data-testid="swatch-{swatch.name}"
    >
      <span class="font-mono text-xs">{swatch.name}</span>
      <span class="text-sm">Text 123</span>
    </li>
  {/each}
</ul>
