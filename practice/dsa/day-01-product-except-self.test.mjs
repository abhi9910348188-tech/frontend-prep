import { test } from "node:test";
import assert from "node:assert/strict";
import { productExceptSelf } from "./day-01-product-except-self.mjs";

test("examples", () => {
  assert.deepEqual(productExceptSelf([1, 2, 3, 4]), [24, 12, 8, 6]);
  assert.deepEqual(productExceptSelf([-1, 1, 0, -3, 3]).map((x) => x + 0), [0, 0, 9, 0, 0]);
});

test("two elements and multiple zeros", () => {
  assert.deepEqual(productExceptSelf([5, 7]), [7, 5]);
  assert.deepEqual(productExceptSelf([0, 4, 0]).map((x) => x + 0), [0, 0, 0]);
});
