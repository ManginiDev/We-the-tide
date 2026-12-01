<script lang="ts">
  import Moon from '@lucide/svelte/icons/moon';
  import Sun from '@lucide/svelte/icons/sun';
  import { currentTheme, onThemeChange, toggleTheme } from '../theme';

  let { label }: { label: string } = $props();

  let theme = $state(currentTheme());
  $effect(() => onThemeChange((next) => (theme = next)));
</script>

<button type="button" class="btn btn-ghost btn-xs btn-square" aria-label={label} title={label} data-testid="theme-toggle" onclick={toggleTheme}>
  {#if theme === 'undertow-dark'}
    <Sun class="size-4" aria-hidden="true" />
  {:else}
    <Moon class="size-4" aria-hidden="true" />
  {/if}
</button>
