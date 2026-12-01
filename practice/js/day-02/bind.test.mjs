import { test } from "node:test";
import assert from "node:assert/strict";
import { myBind, installMyBind } from "./bind.mjs";

function greet(greeting, punct) { return `${greeting}, ${this.name}${punct}`; }

test("binds this", () => {
  const f = myBind(greet, { name: "Ana" });
  assert.equal(f("Hi", "!"), "Hi, Ana!");
});

test("partial arguments", () => {
  const f = myBind(greet, { name: "Ana" }, "Hello");
  assert.equal(f("?"), "Hello, Ana?");
});

test("bound this cannot be overridden by call", () => {
  const f = myBind(greet, { name: "Ana" });
  assert.equal(f.call({ name: "Bob" }, "Yo", "."), "Yo, Ana.");
});

test("works with new", () => {
  function Point(x, y) { this.x = x; this.y = y; }
  const P = myBind(Point, { ignored: true }, 1);
  const p = new P(2);
  assert.ok(p instanceof Point);
  assert.deepEqual([p.x, p.y], [1, 2]);
});

test("installs on Function.prototype", () => {
  installMyBind();
  const f = greet.myBind({ name: "Cy" }, "Hey");
  assert.equal(f("!"), "Hey, Cy!");
  delete Function.prototype.myBind;
});
