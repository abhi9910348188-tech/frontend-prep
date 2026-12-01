import { test } from "node:test";
import assert from "node:assert/strict";
import { lengthOfLIS } from "./day-04-longest-increasing-subsequence.mjs";

test("examples", () => {
  assert.equal(lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18]), 4);
  assert.equal(lengthOfLIS([0, 1, 0, 3, 2, 3]), 4);
  assert.equal(lengthOfLIS([7, 7, 7, 7]), 1);
  assert.equal(lengthOfLIS([]), 0);
});

test("O(n log n) needed: 20k elements under a second", () => {
  const nums = Array.from({ length: 20000 }, (_, i) => (i * 7919) % 20011);
  const t = Date.now();
  lengthOfLIS(nums);
  assert.ok(Date.now() - t < 1000, "too slow, try the binary-search version");
});
