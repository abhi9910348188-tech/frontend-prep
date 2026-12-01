/**
 * Memoize — Day 1 · asked at Tekion
 *
 * memoize(fn, resolver?) returns a function that caches results.
 * - Cache key: resolver(...args) if a resolver is given, otherwise JSON.stringify(args).
 * - Must keep `this`.
 * - Expose the cache as `memoized.cache` (a Map) so callers can clear it.
 *
 * Be ready to discuss: memory growth (LRU / WeakMap for object keys), and why JSON keys break for functions.
 */
export function memoize(fn, resolver) {
  throw new Error("Not implemented");
}
