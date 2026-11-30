<script module lang="ts">
  export const meta = { title: 'Panel', order: 2 };
</script>

<script lang="ts">
  import Button from '../Button/Button.svelte';
  import Panel from './Panel.svelte';
</script>

<div class="grid max-w-2xl gap-3 sm:grid-cols-2" data-testid="demo-panel">
  <Panel title="With title">
    <p class="text-sm">Panels group related content.</p>
  </Panel>
  <Panel title="With actions">
    {#snippet actions()}<Button size="xs" variant="ghost">×10</Button>{/snippet}
    <p class="text-sm">Header actions sit on the right.</p>
  </Panel>
  <Panel>
    <p class="text-sm">No header at all.</p>
  </Panel>
</div>
