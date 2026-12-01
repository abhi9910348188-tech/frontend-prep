import { test } from "node:test";
import assert from "node:assert/strict";
import { curry } from "./curry.mjs";

const add3 = (a, b, c) => a + b + c;

test("any grouping of arguments", () => {
  const c = curry(add3);
  assert.equal(c(1)(2)(3), 6);
  assert.equal(c(1, 2)(3), 6);
  assert.equal(c(1)(2, 3), 6);
  assert.equal(c(1, 2, 3), 6);
});

test("partials are reusable and independent", () => {
  const c = curry(add3);
  const plus1 = c(1);
  const plus1and2 = plus1(2);
  assert.equal(plus1and2(3), 6);
  assert.equal(plus1and2(10), 13);
  assert.equal(plus1(5)(5), 11);
});

test("extra args are passed through", () => {
  const c = curry((a, b) => [a, b]);
  assert.deepEqual(c(1)(2), [1, 2]);
});
