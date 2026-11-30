<script module lang="ts">
  export const meta = { title: 'ThemeToggle', order: 6 };
</script>

<script lang="ts">
  import ThemeToggle from './ThemeToggle.svelte';
</script>

<div data-testid="demo-theme-toggle">
  <ThemeToggle label="Toggle theme" />
</div>
