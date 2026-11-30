<script module lang="ts">
  export const meta = { title: 'Button', order: 1 };
</script>

<script lang="ts">
  import Button from './Button.svelte';

  const variants = ['primary', 'secondary', 'accent', 'ghost', 'outline', 'error'] as const;
  const sizes = ['xs', 'sm', 'md'] as const;
  let clicks = $state(0);
</script>

<div class="flex flex-col gap-3" data-testid="demo-button">
  {#each sizes as size}
    <div class="flex flex-wrap items-center gap-2">
      <span class="w-8 text-xs opacity-60">{size}</span>
      {#each variants as variant}
        <Button {variant} {size} onclick={() => clicks++}>{variant}</Button>
      {/each}
      <Button {size} disabled>disabled</Button>
    </div>
  {/each}
  <p class="text-sm opacity-70">Clicked {clicks} times</p>
</div>
