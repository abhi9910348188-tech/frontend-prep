/**
 * Day 7 · asked at Microsoft
 *
 * 1) Coin Change (LeetCode 322): fewest coins that add up to amount, or -1 if impossible.
 *
 * 2) Tiered rate table with precomputation. Tiers are sorted: [{ upTo, rate }, ...], last upTo = Infinity.
 *    Each unit is charged at the rate of the tier it falls in (like income tax brackets).
 *    createTieredCalculator(tiers) precomputes once and returns total(amount), which should be
 *    O(log tiers) per call (binary search + precomputed totals of full tiers).
 *      tiers = [{upTo:100, rate:1}, {upTo:300, rate:0.5}, {upTo:Infinity, rate:0.25}]
 *      total(250) = 100·1 + 150·0.5 = 175
 */
export function coinChange(coins, amount) {
  throw new Error("Not implemented");
}

export function createTieredCalculator(tiers) {
  throw new Error("Not implemented");
}
