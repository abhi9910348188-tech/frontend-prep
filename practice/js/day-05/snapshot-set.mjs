/**
 * Set with snapshot iterators — Day 5 · asked at Databricks
 *
 * class SnapshotSet
 *   add(x) / remove(x) / contains(x) / size (getter)
 *   [Symbol.iterator]() → iterates the elements AS THEY WERE when the iterator was created,
 *                         even if the set changes while you iterate.
 *
 * The easy answer copies the set per iterator (O(n) per iterator). Then try the interview answer:
 * version numbers on each element so creating an iterator is O(1).
 */
export class SnapshotSet {
  constructor(items) { throw new Error("Not implemented"); }
}
