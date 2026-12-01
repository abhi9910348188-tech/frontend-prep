import { test } from "node:test";
import assert from "node:assert/strict";
import { longestPath } from "./day-10-longest-grid-path.mjs";

test("open 3×3, corner to corner visits every cell", () => {
  assert.equal(longestPath([[0, 0, 0], [0, 0, 0], [0, 0, 0]], [0, 0], [2, 2]), 8);
});

test("walls force a route", () => {
  assert.equal(longestPath([[0, 1], [0, 0]], [0, 0], [1, 1]), 2);
  assert.equal(longestPath([[0, 0, 0], [1, 1, 0], [0, 0, 0]], [0, 0], [2, 0]), 6);
});

test("unreachable, blocked and same cell", () => {
  assert.equal(longestPath([[0, 1], [1, 0]], [0, 0], [1, 1]), -1);
  assert.equal(longestPath([[1, 0]], [0, 0], [0, 1]), -1);
  assert.equal(longestPath([[0]], [0, 0], [0, 0]), 0);
});
