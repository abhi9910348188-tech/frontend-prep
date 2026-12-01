import { test } from "node:test";
import assert from "node:assert/strict";
import { FixedWindowLimiter, SlidingWindowLogLimiter, TokenBucketLimiter, LeakyBucketLimiter } from "./rate-limiter.mjs";

function clock(start = 0) { const c = { t: start }; c.now = () => c.t; return c; }
const take = (l, n) => Array.from({ length: n }, () => l.tryAcquire());

test("fixed window", () => {
  const c = clock();
  const l = new FixedWindowLimiter(3, 1000, c.now);
  assert.deepEqual(take(l, 4), [true, true, true, false]);
  c.t = 999;  assert.equal(l.tryAcquire(), false);
  c.t = 1000; assert.deepEqual(take(l, 4), [true, true, true, false]);
});

test("sliding window log", () => {
  const c = clock();
  const l = new SlidingWindowLogLimiter(2, 1000, c.now);
  assert.equal(l.tryAcquire(), true);          // t=0
  c.t = 500;  assert.equal(l.tryAcquire(), true);
  c.t = 900;  assert.equal(l.tryAcquire(), false);
  c.t = 1000; assert.equal(l.tryAcquire(), true);  // t=0 has left (0, 1000]
  c.t = 1001; assert.equal(l.tryAcquire(), false); // 500 and 1000 are still inside
  c.t = 1500; assert.equal(l.tryAcquire(), true);
});

test("token bucket", () => {
  const c = clock();
  const l = new TokenBucketLimiter(2, 2, c.now); // 2 tokens, refills 2 per second
  assert.deepEqual(take(l, 3), [true, true, false]);
  c.t = 500;  assert.deepEqual(take(l, 2), [true, false]); // +1 token
  c.t = 5000; assert.deepEqual(take(l, 3), [true, true, false]); // capped at capacity
});

test("leaky bucket", () => {
  const c = clock();
  const l = new LeakyBucketLimiter(2, 1, c.now); // holds 2, drains 1 per second
  assert.deepEqual(take(l, 3), [true, true, false]);
  c.t = 1000; assert.deepEqual(take(l, 2), [true, false]);
  c.t = 10000; assert.deepEqual(take(l, 3), [true, true, false]);
});
