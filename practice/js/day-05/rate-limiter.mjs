/**
 * Rate limiters — Day 5 · asked at Google L5
 *
 * Every limiter takes a clock function `now` (ms) so it can be tested, and has tryAcquire() → boolean.
 *
 * FixedWindowLimiter(limit, windowMs, now)
 *   Windows are [0, windowMs), [windowMs, 2·windowMs), ... At most `limit` requests per window.
 * SlidingWindowLogLimiter(limit, windowMs, now)
 *   Allows a request if fewer than `limit` ALLOWED requests happened in (now − windowMs, now].
 * TokenBucketLimiter(capacity, refillPerSecond, now)
 *   Starts full. Tokens refill continuously (fractions count), capped at capacity. Each request uses 1 token.
 * LeakyBucketLimiter(capacity, leakPerSecond, now)
 *   Water level starts at 0 and drains continuously. A request adds 1 if level + 1 ≤ capacity.
 *
 * Be ready to compare: burst behaviour, memory per user, and the fixed-window boundary problem.
 */
export class FixedWindowLimiter {
  constructor(limit, windowMs, now = Date.now) { throw new Error("Not implemented"); }
  tryAcquire() {}
}
export class SlidingWindowLogLimiter {
  constructor(limit, windowMs, now = Date.now) { throw new Error("Not implemented"); }
  tryAcquire() {}
}
export class TokenBucketLimiter {
  constructor(capacity, refillPerSecond, now = Date.now) { throw new Error("Not implemented"); }
  tryAcquire() {}
}
export class LeakyBucketLimiter {
  constructor(capacity, leakPerSecond, now = Date.now) { throw new Error("Not implemented"); }
  tryAcquire() {}
}
