import { test } from "node:test";
import assert from "node:assert/strict";
import { StockSpanner } from "./day-02-stock-span.mjs";

test("example", () => {
  const s = new StockSpanner();
  assert.deepEqual([100, 80, 60, 70, 60, 75, 85].map((p) => s.next(p)), [1, 1, 1, 2, 1, 4, 6]);
});

test("rising and equal prices", () => {
  const s = new StockSpanner();
  assert.deepEqual([1, 2, 2, 3].map((p) => s.next(p)), [1, 2, 3, 4]);
});

test("is fast on 100k increasing prices", () => {
  const s = new StockSpanner();
  let last = 0;
  for (let i = 0; i < 100000; i++) last = s.next(i);
  assert.equal(last, 100000);
});
