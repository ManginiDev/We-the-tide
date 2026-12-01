<script module lang="ts">
  export const meta = { title: 'Palettes', order: 0 };
</script>

<script lang="ts">
  import PalettePreview from './PalettePreview.svelte';

  const palettes = [
    { id: 'proposal', letter: 'N', name: 'Proposal' },
    { id: 'current', letter: 'A', name: 'Current' },
    { id: 'beacon', letter: 'H', name: 'Beacon' },
    { id: 'neon', letter: 'I', name: 'Neon' },
    { id: 'acid', letter: 'J', name: 'Acid' },
    { id: 'ultra', letter: 'K', name: 'Ultra' },
    { id: 'mint', letter: 'L', name: 'Mint' },
    { id: 'ice', letter: 'M', name: 'Ice' },
    { id: 'harbor', letter: 'B', name: 'Harbor' },
    { id: 'mono', letter: 'C', name: 'Mono' },
    { id: 'kelp', letter: 'D', name: 'Kelp' },
    { id: 'iris', letter: 'E', name: 'Iris' },
    { id: 'foam', letter: 'F', name: 'Foam' },
    { id: 'signal', letter: 'G', name: 'Signal' },
  ];
</script>

<div class="flex w-full max-w-2xl flex-col gap-6" data-testid="demo-palettes">
  {#each palettes as palette (palette.id)}
    <PalettePreview {...palette} />
  {/each}
</div>
