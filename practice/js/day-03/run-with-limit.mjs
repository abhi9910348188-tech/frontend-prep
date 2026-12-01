/**
 * Promise concurrency limit / ordered task runner — Day 3 · asked at Fancode, Rippling
 *
 * runWithLimit(tasks, limit)
 *   tasks: array of functions that each return a promise (they must NOT start until you call them)
 *   limit: max number of tasks running at the same time
 * Resolves to the results in the SAME ORDER as tasks (not completion order).
 * If any task rejects, the returned promise rejects with that error (no new tasks start after that).
 *
 * Follow-ups: retries per task; an allSettled-style variant; a class with add(task) for a live queue.
 */
export function runWithLimit(tasks, limit) {
  throw new Error("Not implemented");
}
