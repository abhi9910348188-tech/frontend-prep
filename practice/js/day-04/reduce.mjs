/**
 * Array.prototype.reduce polyfill — Day 4 · asked at Tekion, Arctic Wolf
 *
 * myReduce(arr, callback, initialValue?)
 * - callback(accumulator, item, index, array)
 * - With no initialValue (check arguments length, not `=== undefined`!), start from arr[0] at index 1.
 * - Empty array with no initialValue → throw TypeError.
 * - Skip holes in sparse arrays ([1, , 3]).
 *
 * installReduce() adds Array.prototype.myReduce.
 */
export function myReduce(arr, callback, ...rest) {
  throw new Error("Not implemented");
}

export function installReduce() {
  throw new Error("Not implemented");
}
