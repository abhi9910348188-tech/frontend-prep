import { test, mock, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { mySetTimeout, clearAllTimeout, pendingCount } from "./set-all-timeout.mjs";

beforeEach(() => mock.timers.enable({ apis: ["setTimeout"] }));
afterEach(() => { clearAllTimeout(); mock.timers.reset(); });

test("behaves like setTimeout, passing args", () => {
  const got = [];
  mySetTimeout((a, b) => got.push(a + b), 50, 1, 2);
  mock.timers.tick(50);
  assert.deepEqual(got, [3]);
});

test("clearAllTimeout cancels everything pending", () => {
  let n = 0;
  mySetTimeout(() => n++, 10);
  mySetTimeout(() => n++, 20);
  mySetTimeout(() => n++, 30);
  assert.equal(pendingCount(), 3);
  mock.timers.tick(15);
  assert.equal(n, 1);
  assert.equal(pendingCount(), 2, "a fired timer is no longer pending");
  clearAllTimeout();
  mock.timers.tick(100);
  assert.equal(n, 1);
  assert.equal(pendingCount(), 0);
});

test("the returned id still works with clearTimeout", () => {
  let n = 0;
  const id = mySetTimeout(() => n++, 10);
  clearTimeout(id);
  mock.timers.tick(20);
  assert.equal(n, 0);
});
