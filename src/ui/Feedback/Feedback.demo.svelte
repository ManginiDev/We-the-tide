<script module lang="ts">
  export const meta = { title: 'Feedback', order: 7 };
</script>

<script lang="ts">
  const badges = [
    { id: 'solid', cls: '' },
    { id: 'soft', cls: 'badge-soft' },
    { id: 'outline', cls: 'badge-outline' },
  ];
  const tones = [
    { id: 'primary', cls: 'badge-primary' },
    { id: 'secondary', cls: 'badge-secondary' },
    { id: 'accent', cls: 'badge-accent' },
    { id: 'neutral', cls: 'badge-neutral' },
    { id: 'info', cls: 'badge-info' },
    { id: 'success', cls: 'badge-success' },
    { id: 'warning', cls: 'badge-warning' },
    { id: 'error', cls: 'badge-error' },
  ];
  const bars = [
    { id: 'primary', value: 64, cls: 'progress-primary' },
    { id: 'error', value: 38, cls: 'progress-error' },
  ];
  const alerts = [
    { id: 'info', cls: 'alert-info' },
    { id: 'success', cls: 'alert-success' },
    { id: 'warning', cls: 'alert-warning' },
    { id: 'error', cls: 'alert-error' },
  ];
  const lines = [
    { time: '00:04', cls: '' },
    { time: '00:03', cls: 'text-success' },
    { time: '00:02', cls: 'text-warning' },
    { time: '00:01', cls: 'text-error' },
  ];
</script>

<div class="flex max-w-2xl flex-col gap-4" data-testid="demo-feedback">
  {#each badges as badge (badge.id)}
    <div class="flex flex-wrap items-center gap-2" data-testid="feedback-badges-{badge.id}">
      <span class="w-14 text-xs opacity-60">{badge.id}</span>
      {#each tones as tone (tone.id)}
        <span class="badge {badge.cls} {tone.cls}">{tone.id}</span>
      {/each}
    </div>
  {/each}

  {#each bars as bar (bar.id)}
    <label class="flex flex-col gap-1 text-sm">
      <span class="flex justify-between gap-2"><span>{bar.id}</span><span class="font-mono">{bar.value}%</span></span>
      <progress class="progress w-full {bar.cls}" value={bar.value} max="100" data-testid="feedback-progress-{bar.id}"
      ></progress>
    </label>
  {/each}

  {#each alerts as alert (alert.id)}
    <div role="alert" class="alert {alert.cls}" data-testid="feedback-alert-{alert.id}">
      <span>Something happened.</span>
    </div>
  {/each}

  <ol class="flex flex-col gap-1 text-sm" data-testid="feedback-log">
    {#each lines as line (line.time)}
      <li class="flex gap-2 {line.cls}">
        <span class="font-mono opacity-60">{line.time}</span><span>Something happened.</span>
      </li>
    {/each}
  </ol>
</div>
