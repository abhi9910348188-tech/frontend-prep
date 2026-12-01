# DSA (1 hour a day)

Same layout as the JS problems: `day-NN-name.mjs` is your solution and `day-NN-name.test.mjs` holds the tests. Fill in the `Time: O(?) Space: O(?)` line in each file. Interviewers always ask.

```bash
npm run day -- 4         # today's DSA + JS tests
npm run dsa              # all DSA problems
```

Some tests check speed (for example, 20,000 elements in under a second). That's the signal to move from brute force to the optimal approach.

| Day | Problem | Pattern | File |
| --- | --- | --- | --- |
| 1 | Product of Array Except Self (LC 238) | Prefix / suffix | [file](day-01-product-except-self.mjs) |
| 2 | Online Stock Span (LC 901) | Monotonic stack | [file](day-02-stock-span.mjs) |
| 3 | Minimum platforms | Sort + two pointers | [file](day-03-min-platforms.mjs) |
| 4 | Longest increasing subsequence (LC 300) | DP → binary search | [file](day-04-longest-increasing-subsequence.mjs) |
| 5 | LFU Cache (LC 460) | Hash maps + ordered buckets | [file](day-05-lfu-cache.mjs) |
| 6 | Max-sum subarray with equal ends | Prefix sum + map | [file](day-06-max-sum-equal-ends.mjs) |
| 7 | Coin change (LC 322) + tiered rate total | DP; precompute + binary search | [file](day-07-coin-change.mjs) |
| 8 | Unique paths (LC 62) + min path sum (LC 64) | Grid DP | [file](day-08-grid-paths.mjs) |
| 9 | Word search (LC 79) + Trie (LC 208) | Backtracking; trie | [file](day-09-word-search-trie.mjs) |
| 10 | Longest path in a grid, no revisits | DFS + backtracking | [file](day-10-longest-grid-path.mjs) |
| 11 | Valid Sudoku (LC 36) + Valid Tic-Tac-Toe (LC 794) | Hash sets; counting | [file](day-11-validate-boards.mjs) |
| 12–15 | Redo any problem that took more than 40 minutes | | |
