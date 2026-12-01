import { test } from "node:test";
import assert from "node:assert/strict";
import { KVStore } from "./kv-metrics.mjs";

test("put/get", () => {
  const kv = new KVStore(() => 0);
  kv.put("a", 1);
  assert.equal(kv.get("a"), 1);
  assert.equal(kv.get("missing"), undefined);
});

test("counts calls in a rolling 5-minute window", () => {
  const c = { t: 0 };
  const kv = new KVStore(() => c.t);
  kv.put("a", 1); kv.put("b", 2);
  c.t = 60_000; kv.get("a");
  c.t = 120_000; kv.put("c", 3); kv.get("b"); kv.get("c");
  assert.equal(kv.putCount(), 3);
  assert.equal(kv.getCount(), 3);
  c.t = 300_000; // window is now (0, 300000], so the two puts at t=0 drop out
  assert.equal(kv.putCount(), 1);
  c.t = 360_000;
  assert.equal(kv.getCount(), 2);
  c.t = 1_000_000;
  assert.equal(kv.putCount(), 0);
  assert.equal(kv.getCount(), 0);
});
