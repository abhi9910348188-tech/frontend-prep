/**
 * getElementsByClassName without the native helper — Day 2 · asked at Discord
 *
 * Nodes are plain objects so this runs in Node: { tag, className: "a b c", children: Node[] }.
 * getElementsByClassName(root, "a b") returns every DESCENDANT of root (not root itself)
 * whose className contains ALL the given classes, in document order (pre-order DFS).
 * Class names are separated by any whitespace. Matching is exact per class ("item" ≠ "item-x").
 *
 * In the browser the same code works on real elements via element.classList and element.children.
 */
export function getElementsByClassName(root, classNames) {
  throw new Error("Not implemented");
}
