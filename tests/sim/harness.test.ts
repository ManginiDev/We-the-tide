import { expect, test } from 'bun:test';
import { runSim } from './harness';

test('the player is called once per simulated second', () => {
  let calls = 0;
  runSim({ seconds: 60, play: () => void calls++ });
  expect(calls).toBe(60);
});
