<script lang="ts">
  export interface TabItem {
    id: string;
    label: string;
  }

  let { tabs, active = $bindable() }: { tabs: TabItem[]; active: string } = $props();
</script>

<div role="tablist" class="tabs tabs-border">
  {#each tabs as tab (tab.id)}
    <button
      role="tab"
      class="tab {active === tab.id ? 'tab-active' : ''}"
      aria-selected={active === tab.id}
      data-testid="tab-{tab.id}"
      onclick={() => (active = tab.id)}
    >
      {tab.label}
    </button>
  {/each}
</div>
