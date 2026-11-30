import Decimal from 'break_eternity.js';

export { Decimal };
export type NumLike = Decimal | number | string;

/** Shorthand to build a Decimal. */
export const D = (v: NumLike): Decimal => new Decimal(v);

export const ZERO = D(0);
export const ONE = D(1);
