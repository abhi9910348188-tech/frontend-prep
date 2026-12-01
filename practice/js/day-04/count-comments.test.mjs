import { test } from "node:test";
import assert from "node:assert/strict";
import { countComments } from "./count-comments.mjs";

test("counts every level", () => {
  const thread = [
    { id: 1, text: "a", replies: [{ id: 2, text: "b", replies: [{ id: 3, text: "c" }] }, { id: 4, text: "d", replies: [] }] },
    { id: 5, text: "e" },
  ];
  assert.equal(countComments(thread), 5);
  assert.equal(countComments([]), 0);
});

test("handles very deep threads without a stack overflow", () => {
  let node = { id: 0, replies: [] };
  const root = node;
  for (let i = 1; i < 100000; i++) { const next = { id: i, replies: [] }; node.replies.push(next); node = next; }
  assert.equal(countComments([root]), 100000);
});
