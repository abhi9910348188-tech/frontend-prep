import { test } from "node:test";
import assert from "node:assert/strict";
import { maxSumEqualEnds } from "./day-06-max-sum-equal-ends.mjs";

test("examples", () => {
  assert.equal(maxSumEqualEnds([2, -1, 2, 5, 2]), 10);
  assert.equal(maxSumEqualEnds([1, 3, -2, 1]), 3);
  assert.equal(maxSumEqualEnds([-1, 5, -1, -10, -1]), 3);
});

test("no valid subarray", () => {
  assert.equal(maxSumEqualEnds([1, 2, 3]), null);
  assert.equal(maxSumEqualEnds([4]), null);
});

test("O(n): 200k elements under a second", () => {
  const nums = Array.from({ length: 200000 }, (_, i) => (i % 1000) - 500);
  const t = Date.now();
  maxSumEqualEnds(nums);
  assert.ok(Date.now() - t < 1000);
});
