<script lang="ts">
  // Dev-only: stripped from production builds (rendered behind import.meta.env.DEV).
  import type { Engine } from '$src/core/engine';
  import { allResources, gain } from '$src/core/resources';
  import { createState } from '$src/core/state';
  import Button from '$src/ui/Button/Button.svelte';

  let { engine }: { engine: Engine } = $props();
  let speed = $state(1);
  const speeds = [1, 10, 100];

  function setSpeed(n: number) {
    engine.speed = n;
    speed = n;
  }
  function giveAll() {
    for (const r of allResources()) gain(engine.state, r.id, 1000);
    engine.notify(true);
  }
  function wipe() {
    if (!confirm('Wipe the save and reload?')) return;
    // The beforeunload autosave then stores this fresh state.
    engine.replaceState(createState());
    location.reload();
  }
</script>

<details class="mt-6 rounded border border-dashed border-warning/50 p-2 text-xs" data-testid="debug-panel">
  <summary class="cursor-pointer text-warning">Debug</summary>
  <div class="mt-2 flex flex-col gap-2">
    <div class="flex gap-1">
      {#each speeds as n}
        <Button size="xs" variant={speed === n ? 'primary' : 'ghost'} onclick={() => setSpeed(n)}>×{n}</Button>
      {/each}
    </div>
    <Button size="xs" variant="outline" onclick={giveAll}>+1000 everything</Button>
    <Button size="xs" variant="outline" onclick={() => engine.simulate(3600_000)}>Skip 1 hour</Button>
    <Button size="xs" variant="error" onclick={wipe}>Wipe save</Button>
  </div>
</details>
