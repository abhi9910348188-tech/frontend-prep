import { test, mock, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { throttle } from "./throttle.mjs";

beforeEach(() => mock.timers.enable({ apis: ["setTimeout"] }));
afterEach(() => mock.timers.reset());

test("leading call runs immediately", () => {
  const calls = [];
  const t = throttle((x) => calls.push(x), 100);
  t(1);
  assert.deepEqual(calls, [1]);
});

test("calls during the window collapse into one trailing call with the latest args", () => {
  const calls = [];
  const t = throttle((x) => calls.push(x), 100);
  t(1); t(2); t(3);
  assert.deepEqual(calls, [1]);
  mock.timers.tick(100);
  assert.deepEqual(calls, [1, 3]);
});

test("no trailing call if nothing arrived during the window", () => {
  const calls = [];
  const t = throttle((x) => calls.push(x), 100);
  t(1);
  mock.timers.tick(250);
  assert.deepEqual(calls, [1]);
  t(2);
  assert.deepEqual(calls, [1, 2], "after the window, the next call is leading again");
});

test("at most one call per window under constant calls", () => {
  let n = 0;
  const t = throttle(() => n++, 100);
  for (let i = 0; i < 50; i++) { t(); mock.timers.tick(10); } // 500 ms of calls
  mock.timers.tick(200);
  assert.ok(n >= 5 && n <= 6, `expected 5–6 calls, got ${n}`);
});
