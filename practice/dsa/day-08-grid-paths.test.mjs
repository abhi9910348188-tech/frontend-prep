import { test } from "node:test";
import assert from "node:assert/strict";
import { uniquePaths, minPathSum } from "./day-08-grid-paths.mjs";

test("unique paths", () => {
  assert.equal(uniquePaths(3, 7), 28);
  assert.equal(uniquePaths(3, 2), 3);
  assert.equal(uniquePaths(1, 1), 1);
  assert.equal(uniquePaths(10, 10), 48620);
});

test("min path sum", () => {
  assert.equal(minPathSum([[1, 3, 1], [1, 5, 1], [4, 2, 1]]), 7);
  assert.equal(minPathSum([[1, 2, 3], [4, 5, 6]]), 12);
  assert.equal(minPathSum([[5]]), 5);
});
