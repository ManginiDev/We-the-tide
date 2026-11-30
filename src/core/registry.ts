/** A typed id → definition map. Duplicate ids throw, except during Vite hot reload. */
export function createRegistry<T extends { id: string }>(kind: string) {
  const items = new Map<string, T>();
  return {
    add(item: T): T {
      if (items.has(item.id) && !import.meta.hot) throw new Error(`Duplicate ${kind}: ${item.id}`);
      items.set(item.id, item);
      return item;
    },
    get(id: string): T {
      const item = items.get(id);
      if (!item) throw new Error(`Unknown ${kind}: ${id}`);
      return item;
    },
    has: (id: string): boolean => items.has(id),
    all: (): T[] => [...items.values()],
  };
}
