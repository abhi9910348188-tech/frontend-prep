import { test } from "node:test";
import assert from "node:assert/strict";
import { MyMap } from "./my-map.mjs";

test("set/get/has/size, set returns this", () => {
  const m = new MyMap();
  assert.equal(m.set("a", 1), m);
  m.set("b", 2).set("a", 3);
  assert.equal(m.get("a"), 3);
  assert.equal(m.has("b"), true);
  assert.equal(m.has("z"), false);
  assert.equal(m.get("z"), undefined);
  assert.equal(m.size, 2);
});

test("object, function, NaN and ±0 keys", () => {
  const m = new MyMap();
  const o = {}, o2 = {}, fn = () => {};
  m.set(o, "obj").set(o2, "obj2").set(fn, "fn").set(NaN, "nan").set(0, "zero");
  assert.equal(m.get(o), "obj");
  assert.equal(m.get(o2), "obj2");
  assert.equal(m.get({}), undefined);
  assert.equal(m.get(fn), "fn");
  assert.equal(m.get(NaN), "nan");
  assert.equal(m.get(-0), "zero");
  m.set(1, "number").set("1", "string");
  assert.equal(m.get(1), "number");
  assert.equal(m.get("1"), "string"); // 1 and "1" are different keys
});

test("delete and clear", () => {
  const m = new MyMap([["a", 1], ["b", 2]]);
  assert.equal(m.delete("a"), true);
  assert.equal(m.delete("a"), false);
  assert.equal(m.size, 1);
  m.clear();
  assert.equal(m.size, 0);
  assert.equal(m.has("b"), false);
});

test("iterates in insertion order", () => {
  const m = new MyMap([["x", 1], ["y", 2]]);
  m.set("z", 3).delete("x");
  m.set("x", 4);
  assert.deepEqual([...m], [["y", 2], ["z", 3], ["x", 4]]);
  assert.deepEqual([...m.keys()], ["y", "z", "x"]);
  assert.deepEqual([...m.values()], [2, 3, 4]);
  assert.deepEqual([...m.entries()], [["y", 2], ["z", 3], ["x", 4]]);
});
