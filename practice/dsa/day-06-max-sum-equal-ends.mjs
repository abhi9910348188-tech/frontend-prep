/**
 * Maximum-sum subarray whose first and last elements are equal — Day 6 · asked at Google L5
 *
 * Among all contiguous subarrays of length >= 2 where the first and last elements are equal,
 * return the maximum sum. Return null if there is no such subarray.
 *   [2, -1, 2, 5, 2] → 10   (the whole array)
 *
 * Brute force is O(n²). Aim for O(n): prefix sums + for each value, the smallest prefix
 * seen just before one of its earlier occurrences.
 * Time: O(?)  Space: O(?)
 */
export function maxSumEqualEnds(nums) {
  throw new Error("Not implemented");
}
