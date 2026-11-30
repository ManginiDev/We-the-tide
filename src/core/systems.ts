import type { Ctx } from './context';
import { createRegistry } from './registry';

/** Something that runs every tick. Lower `order` runs first. */
export interface SystemDef {
  id: string;
  order: number;
  tick: (ctx: Ctx, dtSeconds: number) => void;
}

const systems = createRegistry<SystemDef>('system');

export const defineSystem = (def: SystemDef) => systems.add(def);
export const allSystems = () => systems.all().sort((a, b) => a.order - b.order);
