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

  const files = import.meta.glob<string>('./local/*.ttf', { eager: true, query: '?url', import: 'default' });

  const local = [
    { mono: 'Calling Code', file: 'CallingCode-Regular', weight: '400' },
    { mono: 'Monofur', file: 'monof55', weight: '400' },
    { mono: 'Natural Mono', file: 'NaturalMono-Regular', weight: '400' },
    { mono: 'Natural Mono', file: 'NaturalMono-Bold', weight: '700' },
  ].filter(({ file }) => files[`./local/${file}.ttf`]);

  for (const { mono, file, weight } of local) {
    document.fonts.add(new FontFace(mono, `url(${files[`./local/${file}.ttf`]})`, { weight }));
  }

  const monos = [
    'Space Mono',
    'Share Tech Mono',
    'DM Mono',
    'Martian Mono',
    'Azeret Mono',
    'Red Hat Mono',
    'Sometype Mono',
    ...new Set(local.map((font) => font.mono)),
  ];

  const sets = monos.map((mono, i) => ({
    set: String.fromCharCode(65 + i),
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
