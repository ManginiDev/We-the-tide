<script module lang="ts">
  export const meta = { title: 'Fonts', order: 0 };
</script>

<script lang="ts">
  import '@fontsource/ibm-plex-sans/latin-400.css';
  import '@fontsource/ibm-plex-sans/latin-600.css';
  import '@fontsource/ibm-plex-sans/latin-700.css';
  import '@fontsource/ibm-plex-sans-condensed/latin-400.css';
  import '@fontsource/ibm-plex-sans-condensed/latin-600.css';
  import '@fontsource/ibm-plex-sans-condensed/latin-700.css';
  import '@fontsource/ibm-plex-mono/latin-400.css';
  import '@fontsource/ibm-plex-mono/latin-600.css';
  import '@fontsource/ibm-plex-mono/latin-700.css';
  import '@fontsource/barlow/latin-400.css';
  import '@fontsource/barlow/latin-600.css';
  import '@fontsource/barlow/latin-700.css';
  import '@fontsource/barlow-condensed/latin-400.css';
  import '@fontsource/barlow-condensed/latin-600.css';
  import '@fontsource/barlow-condensed/latin-700.css';
  import '@fontsource/jetbrains-mono/latin-400.css';
  import '@fontsource/jetbrains-mono/latin-600.css';
  import '@fontsource/jetbrains-mono/latin-700.css';
  import '@fontsource/inter/latin-400.css';
  import '@fontsource/inter/latin-600.css';
  import '@fontsource/inter/latin-700.css';
  import '@fontsource/space-grotesk/latin-400.css';
  import '@fontsource/space-grotesk/latin-600.css';
  import '@fontsource/space-grotesk/latin-700.css';
  import '@fontsource/space-mono/latin-400.css';
  import '@fontsource/space-mono/latin-700.css';
  import '@fontsource/archivo/latin-400.css';
  import '@fontsource/archivo/latin-600.css';
  import '@fontsource/archivo/latin-700.css';
  import '@fontsource/archivo-narrow/latin-400.css';
  import '@fontsource/archivo-narrow/latin-600.css';
  import '@fontsource/archivo-narrow/latin-700.css';
  import '@fontsource/spline-sans-mono/latin-400.css';
  import '@fontsource/spline-sans-mono/latin-600.css';
  import '@fontsource/spline-sans-mono/latin-700.css';
  import FontPreview from './FontPreview.svelte';

  const sets = [
    { set: 'A', name: 'IBM Plex', sans: 'IBM Plex Sans', display: 'IBM Plex Sans Condensed', mono: 'IBM Plex Mono' },
    { set: 'B', name: 'Barlow', sans: 'Barlow', display: 'Barlow Condensed', mono: 'JetBrains Mono' },
    { set: 'C', name: 'Space', sans: 'Inter', display: 'Space Grotesk', mono: 'Space Mono' },
    { set: 'D', name: 'Archivo', sans: 'Archivo', display: 'Archivo Narrow', mono: 'Spline Sans Mono' },
  ];
</script>

<div class="flex w-full flex-col gap-6" data-testid="demo-fonts">
  {#each sets as preview (preview.set)}
    <FontPreview {...preview} />
  {/each}
</div>
