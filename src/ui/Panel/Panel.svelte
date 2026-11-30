<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    title,
    actions,
    children,
    class: cls = '',
    testid,
  }: { title?: string; actions?: Snippet; children: Snippet; class?: string; testid?: string } = $props();
</script>

<section class="card card-sm border border-base-300 bg-base-200 {cls}" data-testid={testid}>
  <div class="card-body gap-2">
    {#if title || actions}
      <header class="flex items-center justify-between gap-2">
        {#if title}<h2 class="card-title text-sm">{title}</h2>{/if}
        {#if actions}<div class="flex gap-1">{@render actions()}</div>{/if}
      </header>
    {/if}
    {@render children()}
  </div>
</section>
