import assert from 'node:assert/strict';
import { test } from 'node:test';
import { breakdown, monthlyPrices, total } from '../src/lib/cost.ts';

const plan = {
  monthlyPrice: 95,
  promo: { monthlyPrice: 65, months: 6 },
  setupFee: 49,
  modem: { oneOff: 15, monthly: 5 },
};

test('counts the promo, then the normal price', () => {
  assert.equal(total(plan, 12, false), 6 * 65 + 6 * 95 + 49);
  assert.equal(total(plan, 24, false), 6 * 65 + 18 * 95 + 49);
});
test('adds one-off and monthly modem costs', () => {
  assert.equal(total(plan, 12, true) - total(plan, 12, false), 15 + 60);
});
test('a promo longer than the period never over-counts', () => {
  assert.equal(total({ ...plan, promo: { monthlyPrice: 50, months: 18 } }, 12, false), 649);
});
test('works without a promo and avoids floating point drift', () => {
  assert.equal(total({ ...plan, promo: null, monthlyPrice: 79.99, setupFee: 0 }, 24, false), 1919.76);
});
test('refuses to price a modem that is not supplied', () => {
  assert.throws(() => breakdown({ ...plan, modem: null }, 12, true));
});
test('monthly prices step up when the promo ends', () => {
  assert.deepEqual(monthlyPrices(plan, 8), [65, 65, 65, 65, 65, 65, 95, 95]);
});
