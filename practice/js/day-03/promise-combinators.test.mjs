import { test } from "node:test";
import assert from "node:assert/strict";
import { promiseAll, promiseAllSettled, promiseRace, promiseAny } from "./promise-combinators.mjs";

const after = (ms, v, fail = false) => new Promise((res, rej) => setTimeout(() => (fail ? rej(v) : res(v)), ms));

test("all: keeps input order, accepts plain values, empty → []", async () => {
  assert.deepEqual(await promiseAll([after(30, "a"), "b", after(10, "c")]), ["a", "b", "c"]);
  assert.deepEqual(await promiseAll([]), []);
});

test("all: rejects with the first rejection", async () => {
  await assert.rejects(promiseAll([after(30, "a"), after(10, "boom", true), after(20, "late", true)]), (e) => e === "boom");
});

test("allSettled: reports every outcome in order", async () => {
  const r = await promiseAllSettled([after(20, 1), after(10, "x", true), 3]);
  assert.deepEqual(r, [
    { status: "fulfilled", value: 1 },
    { status: "rejected", reason: "x" },
    { status: "fulfilled", value: 3 },
  ]);
});

test("race: first to settle wins, fulfilled or rejected", async () => {
  assert.equal(await promiseRace([after(30, "slow"), after(10, "fast")]), "fast");
  await assert.rejects(promiseRace([after(30, "slow"), after(10, "err", true)]), (e) => e === "err");
});

test("any: first fulfillment wins, ignoring earlier rejections", async () => {
  assert.equal(await promiseAny([after(5, "e1", true), after(20, "ok"), after(30, "ok2")]), "ok");
});

test("any: all rejected → AggregateError with errors in input order", async () => {
  await assert.rejects(promiseAny([after(20, "e1", true), after(10, "e2", true)]), (e) => {
    assert.ok(e instanceof AggregateError);
    assert.deepEqual(e.errors, ["e1", "e2"]);
    return true;
  });
  await assert.rejects(promiseAny([]), AggregateError);
});
