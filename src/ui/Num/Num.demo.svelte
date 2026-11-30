<script module lang="ts">
  export const meta = { title: 'Num', order: 3 };
</script>

<script lang="ts">
  import Decimal from 'break_eternity.js';
  import Num from './Num.svelte';

  const samples: (number | Decimal)[] = [0, 0.25, 7.5, 42.3, 999, 1234, 5.6e6, 1e12, 3.3e35, new Decimal('1e1000')];
</script>

<table class="table table-sm w-auto" data-testid="demo-num">
  <thead><tr><th>Raw</th><th>Standard</th><th>Scientific</th><th>Signed</th></tr></thead>
  <tbody>
    {#each samples as s}
      <tr>
        <td class="opacity-60">{s.toString()}</td>
        <td><Num value={s} /></td>
        <td><Num value={s} notation="scientific" /></td>
        <td><Num value={s} sign /></td>
      </tr>
    {/each}
  </tbody>
</table>
