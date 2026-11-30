<script module lang="ts">
  export const meta = { title: 'Tooltip', order: 5 };
</script>

<script lang="ts">
  import Button from '../Button/Button.svelte';
  import Tooltip from './Tooltip.svelte';
</script>

<div class="flex flex-wrap gap-4" data-testid="demo-tooltip">
  {#each ['top', 'right', 'bottom', 'left'] as const as placement}
    <Tooltip {placement}>
      {#snippet content()}Tooltip on the <b>{placement}</b>{/snippet}
      <Button variant="outline">Hover: {placement}</Button>
    </Tooltip>
  {/each}
  <Tooltip>
    {#snippet content()}
      <div class="font-semibold">Title</div>
      <div class="flex justify-between gap-4"><span>Label A</span><span>+2.5/s</span></div>
      <div class="flex justify-between gap-4"><span>Label B</span><span>×1.2</span></div>
    {/snippet}
    <Button variant="ghost">Rich content</Button>
  </Tooltip>
</div>
