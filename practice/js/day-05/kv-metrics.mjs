/**
 * Key-value store with rolling call-rate metrics — Day 5 · asked at Databricks
 *
 * class KVStore(now = Date.now)
 *   put(key, value) / get(key)
 *   putCount() / getCount() → number of put/get calls in the last 5 minutes: (now − 300000, now]
 *
 * The naive version stores every timestamp. Then make memory O(seconds in window) with
 * per-second buckets in a circular buffer.
 */
export class KVStore {
  constructor(now = Date.now) { throw new Error("Not implemented"); }
}
