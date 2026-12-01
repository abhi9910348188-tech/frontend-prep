import { test } from "node:test";
import assert from "node:assert/strict";
import { exist, Trie } from "./day-09-word-search-trie.mjs";

const board = () => [
  ["A", "B", "C", "E"],
  ["S", "F", "C", "S"],
  ["A", "D", "E", "E"],
];

test("word search", () => {
  assert.equal(exist(board(), "ABCCED"), true);
  assert.equal(exist(board(), "SEE"), true);
  assert.equal(exist(board(), "ABCB"), false, "cannot reuse a cell");
  assert.equal(exist([["a"]], "a"), true);
});

test("trie", () => {
  const t = new Trie();
  t.insert("apple");
  assert.equal(t.search("apple"), true);
  assert.equal(t.search("app"), false);
  assert.equal(t.startsWith("app"), true);
  t.insert("app");
  assert.equal(t.search("app"), true);
  assert.equal(t.startsWith("b"), false);
});
