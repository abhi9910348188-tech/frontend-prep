/**
 * JSON.stringify subset — Day 4 · asked at Snowflake
 *
 * stringify(value) must match JSON.stringify(value) (no spacing/replacer args) for:
 * - null, booleans, finite numbers; NaN and ±Infinity → "null"
 * - strings, escaping  "  \  and control characters \n \r \t (others as \u00XX)
 * - arrays: undefined, functions and symbols become "null"
 * - plain objects: keys with undefined, function or symbol values are skipped
 * - Date → its toJSON() string; any object with a toJSON method uses it
 * - top-level undefined / function → returns undefined
 * Throw TypeError on circular structures.
 */
export function stringify(value) {
  throw new Error("Not implemented");
}
