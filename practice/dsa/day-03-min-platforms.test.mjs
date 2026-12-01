import { test } from "node:test";
import assert from "node:assert/strict";
import { minPlatforms } from "./day-03-min-platforms.mjs";

test("classic example", () => {
  assert.equal(minPlatforms([900, 940, 950, 1100, 1500, 1800], [910, 1200, 1120, 1130, 1900, 2000]), 3);
});

test("arrival equal to a departure needs another platform", () => {
  assert.equal(minPlatforms([900, 1000], [1000, 1100]), 2);
});

test("one train, and no overlap", () => {
  assert.equal(minPlatforms([900], [930]), 1);
  assert.equal(minPlatforms([900, 1000, 1100], [930, 1030, 1130]), 1);
});
