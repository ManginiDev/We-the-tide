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

  const monos = [
    'Space Mono',
    'Share Tech Mono',
    'DM Mono',
    'Martian Mono',
    'Azeret Mono',
    'Red Hat Mono',
    'Sometype Mono',
  ];

  const sets = monos.map((mono, i) => ({
    set: 'ABCDEFG'.charAt(i),
    name: mono,
    sans: 'Inter',
    display: 'Space Grotesk',
    mono,
  }));
</script>

<div class="flex w-full flex-col gap-6" data-testid="demo-fonts">
  {#each sets as preview (preview.set)}
    <FontPreview {...preview} />
  {/each}
</div>
