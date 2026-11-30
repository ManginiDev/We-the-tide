<script module lang="ts">
  export const meta = { title: 'Fonts', order: 0 };
</script>

<script lang="ts">
  import '@fontsource/inter/latin-400.css';
  import '@fontsource/inter/latin-600.css';
  import '@fontsource/inter/latin-700.css';
  import '@fontsource/space-grotesk/latin-400.css';
  import '@fontsource/space-grotesk/latin-600.css';
  import '@fontsource/space-grotesk/latin-700.css';
  import '@fontsource/space-mono/latin-400.css';
  import '@fontsource/space-mono/latin-700.css';
  import '@fontsource/share-tech-mono/latin-400.css';
  import '@fontsource/dm-mono/latin-400.css';
  import '@fontsource/dm-mono/latin-500.css';
  import '@fontsource/martian-mono/latin-400.css';
  import '@fontsource/martian-mono/latin-700.css';
  import '@fontsource/azeret-mono/latin-400.css';
  import '@fontsource/azeret-mono/latin-700.css';
  import '@fontsource/red-hat-mono/latin-400.css';
  import '@fontsource/red-hat-mono/latin-700.css';
  import '@fontsource/sometype-mono/latin-400.css';
  import '@fontsource/sometype-mono/latin-700.css';
  import FontPreview from './FontPreview.svelte';

  const fonts = [
    { slug: 'space-mono', mono: 'Space Mono', note: 'current, for reference' },
    { slug: 'share-tech-mono', mono: 'Share Tech Mono' },
    { slug: 'dm-mono', mono: 'DM Mono' },
    { slug: 'martian-mono', mono: 'Martian Mono' },
    { slug: 'azeret-mono', mono: 'Azeret Mono' },
    { slug: 'red-hat-mono', mono: 'Red Hat Mono' },
    { slug: 'sometype-mono', mono: 'Sometype Mono' },
  ];
</script>

<div class="grid w-full items-start gap-4 md:grid-cols-2 xl:grid-cols-3" data-testid="demo-fonts">
  {#each fonts as font (font.slug)}
    <FontPreview {...font} />
  {/each}
</div>
