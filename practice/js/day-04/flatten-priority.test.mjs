import { test } from "node:test";
import assert from "node:assert/strict";
import { flattenByLevel } from "./flatten-priority.mjs";

test("level order", () => {
  assert.deepEqual(flattenByLevel([1, [2, [3, 4]], 5, [6]]), [1, 5, 2, 6, 3, 4]);
});

test("deep nesting and empty arrays", () => {
  // "d" and "c" are both 3 levels deep, so left to right: d before c
  assert.deepEqual(flattenByLevel([[[["d"]]], "a", [], ["b", [["c"]]]]), ["a", "b", "d", "c"]);
  assert.deepEqual(flattenByLevel([]), []);
});
