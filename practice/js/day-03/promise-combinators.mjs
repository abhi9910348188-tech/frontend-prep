/**
 * Promise.all / allSettled / race / any polyfills — Day 3 · asked at Tekion, Atlassian, Rippling
 *
 * Don't use the built-in versions. Each takes an iterable (array is enough) that can contain
 * promises AND plain values.
 *
 * promiseAll(items)        → resolves to results in INPUT order; rejects with the first rejection.
 *                            Empty input resolves to [].
 * promiseAllSettled(items) → always resolves to [{ status: "fulfilled", value } | { status: "rejected", reason }].
 * promiseRace(items)       → settles like the first item to settle.
 * promiseAny(items)        → resolves with the first fulfillment; if ALL reject (or input is empty),
 *                            rejects with an AggregateError whose .errors are in input order.
 *
 * Be ready to explain: when you'd pick allSettled over all, and why race doesn't cancel the losers.
 */
export function promiseAll(items) { throw new Error("Not implemented"); }
export function promiseAllSettled(items) { throw new Error("Not implemented"); }
export function promiseRace(items) { throw new Error("Not implemented"); }
export function promiseAny(items) { throw new Error("Not implemented"); }
