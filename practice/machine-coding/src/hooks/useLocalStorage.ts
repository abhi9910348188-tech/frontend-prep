/**
 * Day 6 — useLocalStorage(key, initialValue): like useState, but the value is saved to localStorage
 * as JSON and read back on mount.
 * - The setter accepts a value or an updater function, like setState.
 * - If stored JSON is invalid, fall back to initialValue.
 * - Bonus: sync across tabs with the "storage" event.
 */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void] {
  throw new Error("Not implemented");
}
