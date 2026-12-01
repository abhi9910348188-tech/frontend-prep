import { test } from "node:test";
import assert from "node:assert/strict";
import { createCachedFetcher } from "./cached-fetcher.mjs";

function fakeApi() {
  const api = { calls: [], failNext: false };
  api.fetch = (key) => {
    api.calls.push(key);
    const fail = api.failNext;
    api.failNext = false;
    return new Promise((res, rej) => setTimeout(() => (fail ? rej(new Error("down")) : res(`value:${key}:${api.calls.length}`)), 10));
  };
  return api;
}

test("concurrent calls share one request", async () => {
  const api = fakeApi();
  const c = createCachedFetcher(api.fetch);
  const [a, b, d] = await Promise.all([c.get("x"), c.get("x"), c.get("y")]);
  assert.equal(a, b);
  assert.notEqual(a, d);
  assert.deepEqual(api.calls, ["x", "y"]);
});

test("caches until ttl expires", async () => {
  const api = fakeApi();
  const clock = { t: 0 };
  const c = createCachedFetcher(api.fetch, { ttlMs: 1000, now: () => clock.t });
  const first = await c.get("x");
  clock.t = 999;
  assert.equal(await c.get("x"), first);
  clock.t = 1000;
  assert.notEqual(await c.get("x"), first);
  assert.equal(api.calls.length, 2);
});

test("errors are not cached", async () => {
  const api = fakeApi();
  const c = createCachedFetcher(api.fetch);
  api.failNext = true;
  await assert.rejects(c.get("x"), /down/);
  assert.match(await c.get("x"), /^value:x/);
  assert.equal(api.calls.length, 2);
});

test("invalidate", async () => {
  const api = fakeApi();
  const c = createCachedFetcher(api.fetch);
  await c.get("x");
  c.invalidate("x");
  await c.get("x");
  assert.equal(api.calls.length, 2);
});
