/**
 * Day 6 (then typed properly on Day 8) — useFetch(fetcher, deps)
 *
 * Runs `fetcher(signal)` on mount and whenever `deps` change. Returns a discriminated union
 * (no separate loading/error booleans that can contradict each other) plus refetch().
 * - Aborts the previous request when deps change or the component unmounts.
 * - An aborted request never sets state.
 * - refetch() runs the fetcher again with the same deps.
 */
export type RequestState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: Error };

export function useFetch<T>(
  fetcher: (signal: AbortSignal) => Promise<T>,
  deps: readonly unknown[],
): RequestState<T> & { refetch: () => void } {
  throw new Error("Not implemented");
}
