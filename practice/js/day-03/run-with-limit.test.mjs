import { test } from "node:test";
import assert from "node:assert/strict";
import { runWithLimit } from "./run-with-limit.mjs";

function tracker() {
  const t = { active: 0, maxActive: 0, started: [] };
  t.task = (id, ms, fail = false) => () => {
    t.started.push(id);
    t.active++;
    t.maxActive = Math.max(t.maxActive, t.active);
    return new Promise((res, rej) => setTimeout(() => { t.active--; fail ? rej(new Error(id)) : res(id); }, ms));
  };
  return t;
}

test("results keep task order even when they finish out of order", async () => {
  const t = tracker();
  const r = await runWithLimit([t.task("a", 30), t.task("b", 5), t.task("c", 15), t.task("d", 1)], 2);
  assert.deepEqual(r, ["a", "b", "c", "d"]);
});

test("never runs more than `limit` at once, and uses the full limit", async () => {
  const t = tracker();
  await runWithLimit(Array.from({ length: 8 }, (_, i) => t.task(i, 5 + (i % 3) * 5)), 3);
  assert.equal(t.maxActive, 3);
  assert.equal(t.started.length, 8);
});

test("tasks are not started before they are scheduled", async () => {
  const t = tracker();
  const p = runWithLimit([t.task("a", 20), t.task("b", 20), t.task("c", 20)], 1);
  assert.deepEqual(t.started, ["a"]);
  await p;
  assert.deepEqual(t.started, ["a", "b", "c"]);
});

test("rejects with the first error", async () => {
  const t = tracker();
  await assert.rejects(runWithLimit([t.task("a", 10), t.task("bad", 5, true), t.task("c", 10)], 2), /bad/);
});

test("empty list and limit larger than tasks", async () => {
  assert.deepEqual(await runWithLimit([], 3), []);
  const t = tracker();
  assert.deepEqual(await runWithLimit([t.task("x", 1)], 10), ["x"]);
});
