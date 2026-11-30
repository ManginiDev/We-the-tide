import { createSubscriber } from 'svelte/reactivity';

/**
 * Bridge from any plain-TS event source to Svelte reactivity.
 * Call the returned function inside $derived to re-run it whenever the source fires.
 *
 *   const tick = createTicker(engine.subscribe);
 *   const messages = $derived.by(() => (tick(), engine.messages));
 */
export function createTicker(subscribe: (onChange: () => void) => () => void): () => void {
  return createSubscriber((update) => subscribe(update));
}
