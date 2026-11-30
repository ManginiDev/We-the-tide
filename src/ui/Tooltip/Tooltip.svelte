<script lang="ts">
  import { autoUpdate, computePosition, flip, offset, shift, type Placement } from '@floating-ui/dom';
  import type { Snippet } from 'svelte';

  let {
    content,
    children,
    placement = 'right',
    class: cls = '',
  }: { content: Snippet; children: Snippet; placement?: Placement; class?: string } = $props();

  let open = $state(false);
  let trigger: HTMLElement | undefined = $state();
  let floating: HTMLElement | undefined = $state();

  $effect(() => {
    if (!open || !trigger || !floating) return;
    const t = trigger;
    const f = floating;
    return autoUpdate(t, f, async () => {
      const { x, y } = await computePosition(t, f, {
        placement,
        strategy: 'fixed',
        middleware: [offset(8), flip(), shift({ padding: 8 })],
      });
      Object.assign(f.style, { left: `${x}px`, top: `${y}px` });
    });
  });
</script>

<span
  bind:this={trigger}
  class="inline-block {cls}"
  role="presentation"
  onmouseenter={() => (open = true)}
  onmouseleave={() => (open = false)}
  onfocusin={() => (open = true)}
  onfocusout={() => (open = false)}
>
  {@render children()}
</span>

{#if open}
  <div
    bind:this={floating}
    role="tooltip"
    class="pointer-events-none fixed z-50 max-w-xs rounded-box border border-base-300 bg-base-100 px-3 py-2 text-xs shadow-lg"
    style="left: 0; top: 0;"
  >
    {@render content()}
  </div>
{/if}
