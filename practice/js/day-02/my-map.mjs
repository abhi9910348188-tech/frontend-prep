/**
 * Map polyfill — Day 2 · asked at Razorpay
 *
 * Build MyMap WITHOUT using the built-in Map or Set.
 * - set(key, value) returns this; get(key); has(key); delete(key) returns boolean; clear(); size (getter)
 * - Keys can be any type: objects, functions, NaN (NaN equals NaN), -0 and +0 are the same key.
 * - Iteration (for..of, keys(), values(), entries()) is in insertion order.
 *
 * Be ready to discuss: how to make get() O(1) for primitives and objects (hint: hash primitives; tag objects).
 */
export class MyMap {
  constructor(entries) {
    throw new Error("Not implemented");
  }
}
