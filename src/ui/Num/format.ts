import Decimal from 'break_eternity.js';

export type Notation = 'standard' | 'scientific';

const SUFFIXES = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc'];

/** 1234 → "1.23K", 1e40 → "1.00e40". Small numbers keep one decimal when useful. */
export function formatNum(value: Decimal | number, notation: Notation = 'standard'): string {
  const d = new Decimal(value);
  if (d.lt(0)) return `-${formatNum(d.neg(), notation)}`;
  if (d.lt(1000)) {
    const n = d.toNumber();
    if (n === 0) return '0';
    return n < 10 && !Number.isInteger(n) ? n.toFixed(2).replace(/\.?0+$/, '') : n < 100 ? n.toFixed(1).replace(/\.0$/, '') : Math.floor(n).toString();
  }
  const exp = d.log10().floor().toNumber();
  if (notation === 'standard' && exp < SUFFIXES.length * 3) {
    const tier = Math.floor(exp / 3);
    return `${d.div(Decimal.pow(10, tier * 3)).toNumber().toFixed(2)}${SUFFIXES[tier]}`;
  }
  if (d.layer > 1) return d.toString();
  const mantissa = d.div(Decimal.pow(10, exp)).toNumber();
  return `${mantissa.toFixed(2)}e${exp}`;
}
