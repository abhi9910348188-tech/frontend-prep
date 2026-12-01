/**
 * Caching + concurrent request dedupe — Day 5 · asked at Fancode, Databricks
 *
 * createCachedFetcher(fetcher, { ttlMs = 60000, now = Date.now } = {})
 *   fetcher(key) → Promise<value>
 * Returns { get(key), invalidate(key) }:
 * - Concurrent get(key) calls while a request is in flight share ONE fetcher call.
 * - A fulfilled value is cached for ttlMs; after that the next get refetches.
 * - Rejections are NOT cached: the next get tries again.
 * - invalidate(key) forgets the cached value.
 *
 * Follow-up: stale-while-revalidate, max cache size (LRU), AbortController support.
 */
export function createCachedFetcher(fetcher, options = {}) {
  throw new Error("Not implemented");
}
