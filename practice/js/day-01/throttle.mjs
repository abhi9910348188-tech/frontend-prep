/**
 * Throttle — Day 1 · asked at Razorpay, Discord, Snowflake
 *
 * throttle(fn, wait) runs `fn` immediately on the first call (leading edge),
 * then at most once per `wait` ms. If calls arrive during the wait, `fn` runs once
 * more at the end of the window with the LATEST arguments (trailing edge).
 *
 * Real use: scroll handlers, drag, analytics pings.
 * Be ready to explain: debounce vs throttle, and when you'd use requestAnimationFrame instead.
 */
export function throttle(fn, wait) {
  throw new Error("Not implemented");
}
