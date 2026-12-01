/**
 * Curry — Day 1 · asked at Tekion
 *
 * curry(fn) returns a function that collects arguments across calls until it has
 * fn.length of them, then calls fn. Any grouping must work:
 *   curry(add3)(1)(2)(3) === curry(add3)(1, 2)(3) === curry(add3)(1)(2, 3) === curry(add3)(1, 2, 3)
 * Calls must not share state: a partially applied function can be reused.
 *
 * Follow-up: infinite currying sum(1)(2)(3)() === 6.
 */
export function curry(fn) {
  throw new Error("Not implemented");
}
