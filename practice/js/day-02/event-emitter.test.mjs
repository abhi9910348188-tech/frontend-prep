import { test } from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "./event-emitter.mjs";

test("on + emit in order, with args; emit returns whether anything ran", () => {
  const e = new EventEmitter();
  const log = [];
  e.on("x", (a, b) => log.push(["first", a, b]));
  e.on("x", (a) => log.push(["second", a]));
  assert.equal(e.emit("x", 1, 2), true);
  assert.deepEqual(log, [["first", 1, 2], ["second", 1]]);
  assert.equal(e.emit("nothing"), false);
});

test("unsubscribe function and off()", () => {
  const e = new EventEmitter();
  let n = 0;
  const f = () => n++;
  const unsub = e.on("x", f);
  e.emit("x"); unsub(); e.emit("x");
  assert.equal(n, 1);
  e.on("x", f); e.off("x", f); e.emit("x");
  assert.equal(n, 1);
  assert.equal(e.listenerCount("x"), 0);
});

test("once runs once and can be removed with off", () => {
  const e = new EventEmitter();
  let n = 0;
  const f = () => n++;
  e.once("x", f);
  e.emit("x"); e.emit("x");
  assert.equal(n, 1);
  e.once("y", f); e.off("y", f); e.emit("y");
  assert.equal(n, 1);
});

test("removing a listener during emit does not skip the next one", () => {
  const e = new EventEmitter();
  const log = [];
  const a = () => { log.push("a"); e.off("x", a); };
  e.on("x", a);
  e.on("x", () => log.push("b"));
  e.emit("x");
  assert.deepEqual(log, ["a", "b"]);
});

test("the same function added twice runs twice", () => {
  const e = new EventEmitter();
  let n = 0;
  const f = () => n++;
  e.on("x", f); e.on("x", f);
  e.emit("x");
  assert.equal(n, 2);
  assert.equal(e.listenerCount("x"), 2);
});
