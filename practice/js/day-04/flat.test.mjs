import { test } from "node:test";
import assert from "node:assert/strict";
import { flat, installFlat } from "./flat.mjs";

const input = [1, [2, [3, [4, [5]]]], 6];

test("default depth is 1", () => {
  assert.deepEqual(flat(input), [1, 2, [3, [4, [5]]], 6]);
});

test("custom depth, 0 and Infinity", () => {
  assert.deepEqual(flat(input, 2), [1, 2, 3, [4, [5]], 6]);
  assert.deepEqual(flat(input, 0), input);
  assert.deepEqual(flat(input, Infinity), [1, 2, 3, 4, 5, 6]);
});

test("does not mutate the input", () => {
  const a = [1, [2]];
  flat(a, Infinity);
  assert.deepEqual(a, [1, [2]]);
});

test("installs on Array.prototype", () => {
  installFlat();
  assert.deepEqual([[1], [[2]]].myFlat(Infinity), [1, 2]);
  delete Array.prototype.myFlat;
});
