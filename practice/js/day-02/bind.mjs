/**
 * Function.prototype.bind polyfill — Day 2 · asked at Rippling
 *
 * myBind(fn, thisArg, ...presetArgs) returns a new function that:
 * - calls fn with `this` = thisArg,
 * - prepends presetArgs to the arguments it is called with (partial application),
 * - when called with `new`, ignores thisArg and builds an instance of fn (instanceof fn is true).
 *
 * installMyBind() adds it as Function.prototype.myBind so you can write fn.myBind(obj, 1).
 */
export function myBind(fn, thisArg, ...presetArgs) {
  throw new Error("Not implemented");
}

export function installMyBind() {
  // Function.prototype.myBind = function (thisArg, ...args) { ... }
  throw new Error("Not implemented");
}
