import { test } from "node:test";
import assert from "node:assert/strict";
import { coinChange, createTieredCalculator } from "./day-07-coin-change.mjs";

test("coin change", () => {
  assert.equal(coinChange([1, 2, 5], 11), 3);
  assert.equal(coinChange([2], 3), -1);
  assert.equal(coinChange([1], 0), 0);
  assert.equal(coinChange([186, 419, 83, 408], 6249), 20);
});

test("tiered total", () => {
  const total = createTieredCalculator([{ upTo: 100, rate: 1 }, { upTo: 300, rate: 0.5 }, { upTo: Infinity, rate: 0.25 }]);
  assert.equal(total(0), 0);
  assert.equal(total(50), 50);
  assert.equal(total(100), 100);
  assert.equal(total(250), 175);
  assert.equal(total(500), 250);
});
