<script lang="ts">
  import type Decimal from 'break_eternity.js';
  import { formatNum, type Notation } from './format';

  let {
    value,
    notation = 'standard',
    sign = false,
    class: cls = '',
  }: { value: Decimal | number; notation?: Notation; sign?: boolean; class?: string } = $props();

  const text = $derived.by(() => {
    const s = formatNum(value, notation);
    const positive = typeof value === 'number' ? value > 0 : value.gt(0);
    return sign && positive ? `+${s}` : s;
  });
</script>

<span class="tabular-nums {cls}">{text}</span>
