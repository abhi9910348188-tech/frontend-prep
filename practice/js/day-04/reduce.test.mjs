import { test } from "node:test";
import assert from "node:assert/strict";
import { myReduce, installReduce } from "./reduce.mjs";

test("with and without an initial value", () => {
  assert.equal(myReduce([1, 2, 3], (a, b) => a + b, 10), 16);
  assert.equal(myReduce([1, 2, 3], (a, b) => a + b), 6);
});

test("passes index and array", () => {
  const seen = [];
  myReduce(["a", "b"], (acc, x, i, arr) => { seen.push([x, i, arr.length]); return acc; }, null);
  assert.deepEqual(seen, [["a", 0, 2], ["b", 1, 2]]);
});

test("an explicit undefined initial value is still an initial value", () => {
  const r = myReduce([1], (acc, x) => [acc, x], undefined);
  assert.deepEqual(r, [undefined, 1]);
});

test("empty array: TypeError without initial, initial returned with it", () => {
  assert.throws(() => myReduce([], (a, b) => a + b), TypeError);
  assert.equal(myReduce([], (a, b) => a + b, 5), 5);
});

test("skips holes", () => {
  // eslint-disable-next-line no-sparse-arrays
  assert.equal(myReduce([1, , 3], (a, b) => a + b), 4);
});

test("installs on Array.prototype", () => {
  installReduce();
  assert.equal([1, 2].myReduce((a, b) => a * b), 2);
  delete Array.prototype.myReduce;
});
