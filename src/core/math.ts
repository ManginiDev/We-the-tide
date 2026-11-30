import { D, type Decimal, type NumLike } from './num';

/** Price of the next purchase: base × growth^owned */
export function costAt(base: NumLike, growth: NumLike, owned: number): Decimal {
  return D(base).mul(D(growth).pow(owned));
}

/** Price of buying `n` more at once: base × growth^owned × (growth^n − 1) / (growth − 1) */
export function bulkCost(base: NumLike, growth: NumLike, owned: number, n: number): Decimal {
  const g = D(growth);
  if (g.eq(1)) return D(base).mul(n);
  return costAt(base, g, owned).mul(g.pow(n).sub(1)).div(g.sub(1));
}

/** Most purchases affordable with `have`: floor(log_g(have × (g − 1) / next + 1)) */
export function maxAffordable(base: NumLike, growth: NumLike, owned: number, have: NumLike): number {
  const g = D(growth);
  const next = costAt(base, g, owned);
  if (D(have).lt(next)) return 0;
  if (g.eq(1)) return D(have).div(base).floor().toNumber();
  return D(have).mul(g.sub(1)).div(next).add(1).log(g).floor().toNumber();
}
