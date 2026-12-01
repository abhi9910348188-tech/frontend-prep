import { test } from "node:test";
import assert from "node:assert/strict";
import { getElementsByClassName } from "./get-elements-by-class-name.mjs";

const el = (tag, className = "", children = []) => ({ tag, className, children });

const tree = el("div", "item root", [
  el("p", "item"),
  el("section", "box", [
    el("span", "item  active"),
    el("span", "item-x active"),
    el("ul", "", [el("li", "active item")]),
  ]),
  el("p", "ITEM"),
]);

test("finds descendants in document order, excluding root", () => {
  const found = getElementsByClassName(tree, "item").map((n) => n.tag);
  assert.deepEqual(found, ["p", "span", "li"]);
});

test("multiple classes must all match, any order and spacing", () => {
  const found = getElementsByClassName(tree, "  active   item ").map((n) => n.tag);
  assert.deepEqual(found, ["span", "li"]);
});

test("no partial-word or case-insensitive matches", () => {
  assert.deepEqual(getElementsByClassName(tree, "item-").length, 0);
  assert.deepEqual(getElementsByClassName(tree, "ITEM").length, 1);
});
