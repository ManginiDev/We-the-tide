/**
 * Every feature, registered in a fixed order: add `import './<name>';` per feature folder.
 * The architecture test fails if a feature folder is missing from this list.
 * (Explicit imports, not import.meta.glob, so `bun test` can load them too.)
 */
export {};
