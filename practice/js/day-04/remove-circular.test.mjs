import { test } from "node:test";
import assert from "node:assert/strict";
import { removeCircular } from "./remove-circular.mjs";

test("drops self references", () => {
  const a = { name: "a" };
  a.self = a;
  assert.deepEqual(removeCircular(a), { name: "a" });
  assert.equal(a.self, a, "input is not modified");
});

test("drops references back to an ancestor, deep down", () => {
  const root = { child: { grand: { n: 1 } } };
  root.child.grand.up = root;
  root.child.parent = root;
  assert.deepEqual(removeCircular(root), { child: { grand: { n: 1 } } });
});

test("keeps shared, non-circular references", () => {
  const shared = { v: 1 };
  const o = { p: shared, q: shared };
  assert.deepEqual(removeCircular(o), { p: { v: 1 }, q: { v: 1 } });
});

test("arrays", () => {
  const list = [1, { x: 2 }];
  list.push(list);
  const r = removeCircular(list);
  assert.doesNotThrow(() => JSON.stringify(r));
  assert.deepEqual(r.filter((v) => v !== undefined), [1, { x: 2 }]);
});
