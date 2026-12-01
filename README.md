# We the Tide

An incremental game that runs in the browser.

Play: https://managinidev.github.io/We-the-tide/

## Development

Requires [Bun](https://bun.sh).

```sh
bun install
bun run dev      # game at /, wiki at /wiki.html, components at /components.html
bun run test     # unit tests
bun run sim      # gameplay simulations
bun run check    # type check
bun run build    # static build in dist/
bun run deploy   # build and publish to GitHub Pages (gh-pages branch)
```

## Scripting

The game exposes `window.game` on purpose. Automate, script and tinker as you like.
