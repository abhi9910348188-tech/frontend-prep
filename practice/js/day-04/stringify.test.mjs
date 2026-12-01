import { test } from "node:test";
import assert from "node:assert/strict";
import { stringify } from "./stringify.mjs";

const same = (v) => assert.equal(stringify(v), JSON.stringify(v));

test("primitives", () => {
  [null, true, false, 0, -1.5, 1e21, NaN, Infinity, -Infinity, "", "plain"].forEach(same);
});

test("string escaping", () => {
  same('quote " backslash \\ newline \n tab \t return \r');
  same("control \u0001 char");
});

test("arrays and objects", () => {
  same([1, "a", null, [2, [3]]]);
  same([undefined, () => 1, Symbol("s")]);
  same({ a: 1, b: undefined, c: () => 1, d: { e: [true, { f: null }] } });
  same({});
  same([]);
});

test("toJSON and Date", () => {
  same({ when: new Date(Date.UTC(2026, 11, 2)) });
  same({ x: { toJSON: () => "custom" } });
});

test("top-level undefined and functions", () => {
  assert.equal(stringify(undefined), undefined);
  assert.equal(stringify(() => 1), undefined);
});

test("circular structures throw TypeError", () => {
  const a = {};
  a.self = a;
  assert.throws(() => stringify(a), TypeError);
});
