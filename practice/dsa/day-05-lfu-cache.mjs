/**
 * LFU Cache (LeetCode 460) — Day 5 · asked at Freshworks (Staff)
 *
 * class LFUCache(capacity)
 *   get(key)        → value or -1; counts as a use
 *   put(key, value) → insert or update (update counts as a use). When full, evict the
 *                     least frequently used key; ties go to the least RECENTLY used.
 * Both in O(1). Hint: Map key → node, Map freq → ordered set of keys (a JS Map keeps insertion order), minFreq.
 *
 * Time: O(?)  Space: O(?)
 */
export class LFUCache {
  constructor(capacity) {
    throw new Error("Not implemented");
  }
  get(key) {}
  put(key, value) {}
}
