<script module lang="ts">
  export const meta = { title: 'Typography', order: 0.5 };
</script>

<script lang="ts">
  import Num from '../Num/Num.svelte';

  const rows = [
    { name: 'Resource A', value: 1234, rate: 2.5 },
    { name: 'Resource B', value: 5.6e6, rate: 118 },
    { name: 'Resource C', value: 42.3, rate: -0.4 },
  ];
</script>

<div class="flex max-w-2xl flex-col gap-4" data-testid="demo-typography">
  <div class="flex flex-col gap-1">
    <h1 class="font-display text-3xl font-bold">Heading one</h1>
    <h2 class="font-display text-2xl font-bold">Heading two</h2>
    <h3 class="font-display text-xl font-semibold">Heading three</h3>
    <h4 class="font-display text-base font-semibold">Heading four</h4>
  </div>

  <div class="flex flex-col gap-1">
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna
      aliqua.
    </p>
    <p class="text-sm">Small text. <strong>Strong text.</strong> <em>Emphasised text.</em></p>
    <p class="text-xs opacity-60">Extra small muted text.</p>
  </div>

  <div class="flex flex-col gap-1">
    <p class="font-mono text-lg">0123456789 Il1 O0 +×−/%</p>
    <table class="table table-sm w-auto">
      <thead>
        <tr><th>Name</th><th class="text-right">Amount</th><th class="text-right">Rate</th></tr>
      </thead>
      <tbody>
        {#each rows as row (row.name)}
          <tr>
            <td>{row.name}</td>
            <td class="text-right"><Num value={row.value} /></td>
            <td class="text-right"><Num value={row.rate} sign />/s</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
