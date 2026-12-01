import { test } from "node:test";
import assert from "node:assert/strict";
import { SnapshotSet } from "./snapshot-set.mjs";

test("basic set behaviour", () => {
  const s = new SnapshotSet([1, 2]);
  s.add(2); s.add(3);
  assert.equal(s.size, 3);
  assert.equal(s.contains(3), true);
  s.remove(1);
  assert.equal(s.contains(1), false);
  assert.deepEqual([...s].sort(), [2, 3]);
});

test("iterator sees a snapshot", () => {
  const s = new SnapshotSet([1, 2, 3]);
  const it = s[Symbol.iterator]();
  s.remove(2);
  s.add(4);
  const seen = [];
  for (let r = it.next(); !r.done; r = it.next()) seen.push(r.value);
  assert.deepEqual(seen.sort(), [1, 2, 3]);
  assert.deepEqual([...s].sort(), [1, 3, 4]);
});

test("remove then re-add during iteration", () => {
  const s = new SnapshotSet(["a"]);
  const it = s[Symbol.iterator]();
  s.remove("a");
  s.add("a");
  s.add("b");
  assert.deepEqual([...{ [Symbol.iterator]: () => it }], ["a"]);
});
