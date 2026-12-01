import { test } from "node:test";
import assert from "node:assert/strict";
import { deepClone } from "./deep-clone.mjs";

test("primitives come back as is", () => {
  for (const v of [1, "s", null, undefined, true, 10n]) assert.equal(deepClone(v), v);
});

test("nested objects and arrays are copied, not shared", () => {
  const src = { a: [1, { b: 2 }], c: { d: { e: 3 } } };
  const copy = deepClone(src);
  assert.deepEqual(copy, src);
  assert.notEqual(copy.a, src.a);
  assert.notEqual(copy.a[1], src.a[1]);
  assert.notEqual(copy.c.d, src.c.d);
});

test("Date, Map and Set", () => {
  const src = { when: new Date(2026, 11, 2), m: new Map([["k", { v: 1 }]]), s: new Set([1, 2]) };
  const copy = deepClone(src);
  assert.ok(copy.when instanceof Date);
  assert.equal(copy.when.getTime(), src.when.getTime());
  assert.notEqual(copy.when, src.when);
  assert.ok(copy.m instanceof Map);
  assert.deepEqual(copy.m.get("k"), { v: 1 });
  assert.notEqual(copy.m.get("k"), src.m.get("k"));
  assert.ok(copy.s instanceof Set);
  assert.deepEqual([...copy.s], [1, 2]);
});

test("circular references are preserved", () => {
  const src = { name: "root", list: [] };
  src.self = src;
  src.list.push(src);
  const copy = deepClone(src);
  assert.equal(copy.self, copy);
  assert.equal(copy.list[0], copy);
  assert.notEqual(copy, src);
});
