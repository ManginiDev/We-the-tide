import { getAction } from './actions';
import type { Ctx, LogParams } from './context';
import { performReset } from './resets';
import { nextRandom } from './rng';
import { createState, type GameState } from './state';
import { allSystems } from './systems';

export const TICK_MS = 100;
/** Offline progress is capped. */
export const MAX_OFFLINE_MS = 24 * 3600 * 1000;
/** Offline catch-up never runs more than this many steps; steps get longer instead. */
const MAX_STEPS = 3600;
/** How often the UI is told to refresh. */
const NOTIFY_MS = 200;
const LOG_LIMIT = 100;

export interface LogEntry {
  id: number;
  key: string;
  params?: LogParams;
  time: number;
}

/** Runs the simulation. Pure TS: usable in the browser, the wiki and tests. */
export class Engine {
  state: GameState;
  /** Game-time multiplier (debug panel, scripts). */
  speed = 1;
  messages: LogEntry[] = [];

  private listeners = new Set<() => void>();
  private timer: ReturnType<typeof setInterval> | null = null;
  private lastNotify = 0;
  private logId = 0;

  readonly ctx: Ctx;

  constructor(state?: GameState) {
    this.state = state ?? createState();
    const self = this;
    this.ctx = {
      get state() {
        return self.state;
      },
      random: () => nextRandom(self.state),
      log: (key, params) => self.log(key, params),
    };
  }

  /** Advance game time by `gameMs`, in fixed steps. Does not move the clock. */
  simulate(gameMs: number): void {
    const step = Math.max(TICK_MS, gameMs / MAX_STEPS);
    const systems = allSystems();
    for (let left = gameMs; left > 0; left -= step) {
      const dt = Math.min(step, left) / 1000;
      for (const s of systems) s.tick(this.ctx, dt);
    }
  }

  /** Simulate real time elapsed since the last tick (capped). Returns ms simulated. */
  catchUp(now = Date.now()): number {
    const away = Math.min(Math.max(0, now - this.state.lastTick), MAX_OFFLINE_MS);
    this.simulate(away * this.speed);
    this.state.lastTick = now;
    this.notify();
    return away;
  }

  start(): void {
    if (this.timer) return;
    this.timer = setInterval(() => this.catchUp(), TICK_MS);
  }

  stop(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  do(actionId: string, ...args: unknown[]): boolean {
    const ok = (getAction(actionId).run as (ctx: Ctx, ...a: unknown[]) => boolean)(this.ctx, ...args);
    this.notify(true);
    return ok;
  }

  reset(resetId: string): boolean {
    const ok = performReset(this.ctx, resetId);
    this.notify(true);
    return ok;
  }

  replaceState(state: GameState): void {
    this.state = state;
    this.notify(true);
  }

  log(key: string, params?: LogParams): void {
    this.messages = [{ id: ++this.logId, key, params, time: Date.now() }, ...this.messages].slice(0, LOG_LIMIT);
    this.notify(true);
  }

  subscribe = (fn: () => void): (() => void) => {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  };

  notify(force = false): void {
    const now = Date.now();
    if (!force && now - this.lastNotify < NOTIFY_MS) return;
    this.lastNotify = now;
    for (const fn of this.listeners) fn();
  }
}
