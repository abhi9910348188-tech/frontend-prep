import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const PLAN = require("../tracker/plan-data.js");
const M = require("../tracker/metrics.js");

const empty = () => ({ tasks: {}, log: {}, confidence: {}, timer: null });

test("plan data is well formed", () => {
  assert.equal(PLAN.days.length, 15);
  PLAN.days.forEach((d, i) => {
    assert.equal(d.day, i + 1);
    assert.ok(d.tasks.length > 0, `day ${d.day} has tasks`);
    d.tasks.forEach((t) => assert.ok(PLAN.blocks.some((b) => b.id === t.block), `unknown block ${t.block}`));
  });
  const ids = PLAN.days.flatMap((d) => d.tasks.map((t) => t.id));
  assert.equal(new Set(ids).size, ids.length, "task ids are unique");
});

test("day <-> date mapping", () => {
  assert.equal(M.dateForDay(PLAN, 1), "2026-12-02");
  assert.equal(M.dateForDay(PLAN, 15), "2026-12-16");
  assert.equal(M.dayForDate(PLAN, "2026-12-01"), 0);
  assert.equal(M.dayForDate(PLAN, "2026-12-02"), 1);
  assert.equal(M.dayForDate(PLAN, "2026-12-16"), 15);
  assert.equal(M.dayForDate(PLAN, "2026-12-20"), 19);
});

test("planned focus time is the sum of focus blocks", () => {
  assert.equal(M.plannedFocusMinutes(PLAN), 645);
});

test("perfect day scores 100", () => {
  const s = empty();
  PLAN.days[0].tasks.forEach((t) => (s.tasks[t.id] = true));
  s.log[1] = {
    minutes: Object.fromEntries(PLAN.blocks.map((b) => [b.id, b.minutes])),
    applications: 5,
    referrals: 3,
  };
  const st = M.dayStats(PLAN, s, 1);
  assert.equal(st.score, 100);
  assert.equal(st.focusRate, 1);
});

test("score weights: tasks 50, focus 30, job 20", () => {
  const s = empty();
  const d1 = PLAN.days[0];
  // half the tasks (6 tasks on day 1 -> 3)
  d1.tasks.slice(0, 3).forEach((t) => (s.tasks[t.id] = true));
  // half the focus time, focus over plan is capped
  s.log[1] = { minutes: { concepts: 645 / 2 }, applications: 5, referrals: 0 };
  const st = M.dayStats(PLAN, s, 1);
  // 0.5*0.5 + 0.3*0.5 + 0.2*0.5 = 0.5
  assert.equal(st.score, 50);

  s.log[1].minutes.concepts = 2000;
  assert.equal(M.dayStats(PLAN, s, 1).score, Math.round(100 * (0.25 + 0.3 + 0.1)));
});

test("carry-over and pace only count completed days", () => {
  const s = empty();
  let o = M.overall(PLAN, s, 1);
  assert.equal(o.carryOver.length, 0);
  assert.equal(o.pace, "on-track");

  o = M.overall(PLAN, s, 2);
  assert.equal(o.carryOver.length, PLAN.days[0].tasks.length);
  assert.equal(o.pace, "behind");

  PLAN.days[0].tasks.slice(0, -2).forEach((t) => (s.tasks[t.id] = true));
  o = M.overall(PLAN, s, 2);
  assert.equal(o.carryOver.length, 2);
  assert.equal(o.pace, "slightly-behind");

  assert.equal(M.overall(PLAN, s, 0).pace, "not-started");
});

test("focus efficiency uses completed days, or today on Day 1", () => {
  const s = empty();
  s.log[1] = { minutes: { concepts: 180, js: 135 } };
  let o = M.overall(PLAN, s, 1);
  assert.equal(o.plannedMinutes, 645);
  assert.equal(o.focusMinutes, 315);

  s.log[2] = { minutes: { concepts: 9999 } }; // today (day 2) is excluded
  o = M.overall(PLAN, s, 2);
  assert.equal(o.focusMinutes, 315);
  assert.equal(o.plannedMinutes, 645);
});

test("streak skips an unfinished today but breaks on a weak past day", () => {
  const s = empty();
  const perfect = (day) => {
    PLAN.days[day - 1].tasks.forEach((t) => (s.tasks[t.id] = true));
    s.log[day] = { minutes: Object.fromEntries(PLAN.blocks.map((b) => [b.id, b.minutes])), applications: 5, referrals: 3 };
  };
  perfect(1);
  perfect(2);
  assert.equal(M.overall(PLAN, s, 3).streak, 2); // day 3 in progress
  perfect(3);
  assert.equal(M.overall(PLAN, s, 3).streak, 3);
  assert.equal(M.overall(PLAN, s, 5).streak, 0); // day 4 was empty
});

test("formatMinutes", () => {
  assert.equal(M.formatMinutes(0), "0m");
  assert.equal(M.formatMinutes(45), "45m");
  assert.equal(M.formatMinutes(60), "1h");
  assert.equal(M.formatMinutes(645), "10h 45m");
});

test("every file listed in the plan exists", () => {
  const root = join(dirname(fileURLToPath(import.meta.url)), "..");
  const missing = PLAN.days.flatMap((d) => (d.files || []).filter((f) => !existsSync(join(root, f))));
  assert.deepEqual(missing, []);
});
