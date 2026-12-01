import { test } from "node:test";
import assert from "node:assert/strict";
import { LFUCache } from "./day-05-lfu-cache.mjs";

test("LeetCode example", () => {
  const c = new LFUCache(2);
  c.put(1, 1); c.put(2, 2);
  assert.equal(c.get(1), 1);
  c.put(3, 3);                 // evicts 2 (freq 1) — 1 has freq 2
  assert.equal(c.get(2), -1);
  assert.equal(c.get(3), 3);
  c.put(4, 4);                 // 1 and 3 both freq 2; 1 used less recently → evict 1
  assert.equal(c.get(1), -1);
  assert.equal(c.get(3), 3);
  assert.equal(c.get(4), 4);
});

test("update counts as a use and does not evict", () => {
  const c = new LFUCache(2);
  c.put(1, 1); c.put(2, 2);
  c.put(1, 10);                // freq(1)=2
  c.put(3, 3);                 // evict 2
  assert.equal(c.get(1), 10);
  assert.equal(c.get(2), -1);
});

test("capacity 0 stores nothing", () => {
  const c = new LFUCache(0);
  c.put(1, 1);
  assert.equal(c.get(1), -1);
});
