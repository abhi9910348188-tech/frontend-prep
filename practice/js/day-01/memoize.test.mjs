import { test } from "node:test";
import assert from "node:assert/strict";
import { memoize } from "./memoize.mjs";

test("computes once per distinct args", () => {
  let n = 0;
  const sq = memoize((x) => { n++; return x * x; });
  assert.equal(sq(4), 16);
  assert.equal(sq(4), 16);
  assert.equal(sq(5), 25);
  assert.equal(n, 2);
});

test("multiple args are part of the key", () => {
  let n = 0;
  const add = memoize((a, b) => { n++; return a + b; });
  add(1, 2); add(2, 1); add(1, 2);
  assert.equal(n, 2);
});

test("custom resolver", () => {
  let n = 0;
  const byId = memoize((user) => { n++; return user.name.toUpperCase(); }, (user) => user.id);
  byId({ id: 1, name: "a" });
  assert.equal(byId({ id: 1, name: "different object" }), "A");
  assert.equal(n, 1);
});

test("exposes cache as a Map and keeps this", () => {
  const obj = { base: 10, f: null };
  obj.f = memoize(function (x) { return this.base + x; });
  assert.equal(obj.f(1), 11);
  assert.ok(obj.f.cache instanceof Map);
  assert.equal(obj.f.cache.size, 1);
  obj.f.cache.clear();
  assert.equal(obj.f.cache.size, 0);
});
