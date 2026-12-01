import { test } from "node:test";
import assert from "node:assert/strict";
import { CommandHistory, add, multiply } from "./command-history.mjs";

test("execute, undo, redo", () => {
  const h = new CommandHistory(0);
  h.execute(add(5));
  h.execute(multiply(3));
  assert.equal(h.value, 15);
  assert.equal(h.undo(), true);
  assert.equal(h.value, 5);
  assert.equal(h.undo(), true);
  assert.equal(h.value, 0);
  assert.equal(h.undo(), false);
  assert.equal(h.redo(), true);
  assert.equal(h.value, 5);
});

test("new command clears redo", () => {
  const h = new CommandHistory(1);
  h.execute(add(1));
  h.undo();
  assert.equal(h.canRedo, true);
  h.execute(multiply(10));
  assert.equal(h.canRedo, false);
  assert.equal(h.redo(), false);
  assert.equal(h.value, 10);
});

test("canUndo / canRedo", () => {
  const h = new CommandHistory(0);
  assert.equal(h.canUndo, false);
  assert.equal(h.canRedo, false);
  h.execute(add(2));
  assert.equal(h.canUndo, true);
});
