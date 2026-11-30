<script module lang="ts">
  export const meta = { section: 'Game', title: 'Scripting API', order: 90 };
</script>

<script lang="ts">
  import { allActions } from '$src/core/actions';
  import { API_VERSION } from '$src/core/api';
  import { SAVE_VERSION } from '$src/core/save';
  import Panel from '$src/ui/Panel/Panel.svelte';
</script>

<article class="flex max-w-3xl flex-col gap-4" data-testid="wiki-api">
  <h1 class="text-2xl font-bold">Scripting API</h1>
  <p class="text-sm">
    The game exposes <code>window.game</code> on purpose. Script it, automate it, cheat — there is an intended way to
    play, but it's your game. Open the browser console on the game page to try it.
  </p>

  <Panel title="Versions">
    <p class="text-sm">API version <b>{API_VERSION}</b> · Save version <b>{SAVE_VERSION}</b></p>
  </Panel>

  <Panel title="Reference">
    <pre class="overflow-x-auto text-xs">{`game.resources()                 // { id: { amount, cap, rate } }
game.actions()                   // available action ids
game.do(actionId, ...args)
game.resets()                    // [{ id, available, gain }]
game.reset(resetId)
game.setSpeed(10)                // game-time multiplier
game.export() / game.import(text)
game.subscribe(() => ...)        // called when the game updates
game.state                       // raw state, edit at will`}</pre>
  </Panel>

  <Panel title="Actions">
    <ul class="text-sm">
      {#each allActions() as a}<li><code>{a.id}</code></li>{/each}
    </ul>
  </Panel>
</article>
