import { test, mock, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { debounce } from "./debounce.mjs";

beforeEach(() => mock.timers.enable({ apis: ["setTimeout"] }));
afterEach(() => mock.timers.reset());

test("calls once, after the wait, with the latest args", () => {
  const calls = [];
  const d = debounce((...a) => calls.push(a), 100);
  d(1); d(2); d(3);
  mock.timers.tick(99);
  assert.deepEqual(calls, []);
  mock.timers.tick(1);
  assert.deepEqual(calls, [[3]]);
});

test("each call restarts the timer", () => {
  let n = 0;
  const d = debounce(() => n++, 100);
  d(); mock.timers.tick(80);
  d(); mock.timers.tick(80);
  assert.equal(n, 0);
  mock.timers.tick(20);
  assert.equal(n, 1);
});

test("keeps `this`", () => {
  const obj = { v: 42, seen: null, f: null };
  obj.f = debounce(function () { this.seen = this.v; }, 10);
  obj.f();
  mock.timers.tick(10);
  assert.equal(obj.seen, 42);
});

test("cancel() drops the pending call", () => {
  let n = 0;
  const d = debounce(() => n++, 50);
  d(); d.cancel();
  mock.timers.tick(100);
  assert.equal(n, 0);
});
