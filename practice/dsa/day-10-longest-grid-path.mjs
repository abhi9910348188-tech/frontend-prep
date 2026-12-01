/**
 * Longest constrained path in a grid, no revisits — Day 10 · asked at Google L5
 *
 * grid: 0 = open, 1 = blocked. Moves: up/down/left/right, never revisiting a cell.
 * longestPath(grid, [sr, sc], [er, ec]) → the MAXIMUM number of moves of any path from start to end,
 * or -1 if end is unreachable (or start/end is blocked). Start === end → 0.
 *
 * This is backtracking (DFS + mark/unmark). Talk about why it's exponential and how you'd prune.
 * Time: O(?)  Space: O(?)
 */
export function longestPath(grid, start, end) {
  throw new Error("Not implemented");
}
