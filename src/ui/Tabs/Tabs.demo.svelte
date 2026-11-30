<script module lang="ts">
  export const meta = { title: 'Tabs', order: 4 };
</script>

<script lang="ts">
  import Tabs from './Tabs.svelte';

  const tabs = [
    { id: 'one', label: 'First' },
    { id: 'two', label: 'Second' },
    { id: 'three', label: 'Third' },
  ];
  let active = $state('one');
</script>

<div data-testid="demo-tabs">
  <Tabs {tabs} bind:active />
  <p class="mt-2 text-sm opacity-70">Active: {active}</p>
</div>
