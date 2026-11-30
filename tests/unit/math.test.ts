import { describe, expect, test } from 'bun:test';
import { bulkCost, costAt, maxAffordable } from '$src/core/math';

describe('cost scaling', () => {
  test('costAt = base × growth^owned', () => {
    expect(costAt(10, 1.15, 0).toNumber()).toBeCloseTo(10);
    expect(costAt(10, 1.15, 2).toNumber()).toBeCloseTo(13.225);
  });

  test('bulkCost equals the sum of single purchases', () => {
    const single = [0, 1, 2, 3, 4].reduce((sum, n) => sum + costAt(10, 1.15, n).toNumber(), 0);
    expect(bulkCost(10, 1.15, 0, 5).toNumber()).toBeCloseTo(single);
  });

  test('bulkCost with growth 1 is linear', () => {
    expect(bulkCost(10, 1, 3, 4).toNumber()).toBe(40);
  });

  test('maxAffordable is the largest n with bulkCost(n) ≤ have', () => {
    for (const have of [0, 9, 10, 50, 1000, 123456]) {
      const n = maxAffordable(10, 1.15, 3, have);
      if (n > 0) expect(bulkCost(10, 1.15, 3, n).toNumber()).toBeLessThanOrEqual(have + 1e-9);
      expect(bulkCost(10, 1.15, 3, n + 1).toNumber()).toBeGreaterThan(have);
    }
  });
});
