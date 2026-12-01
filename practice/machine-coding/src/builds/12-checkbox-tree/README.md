# Nested checkbox tree

Day 12

## Requirements

- Render `PERMISSIONS` from `lib/data` as nested checkboxes.
- Checking a parent checks all descendants; unchecking unchecks them.
- A parent is checked when all children are checked, indeterminate when some are.
- Show the list of checked leaf ids.

## Interviewers check

- [ ] Indeterminate is set via a ref (`el.indeterminate = true`), not an attribute.
- [ ] Works for any depth.
- [ ] State stores only leaf selections; parent state is derived.

## Follow-ups

- Collapse/expand groups.
- Search that keeps matching branches visible.

## My notes

- Time taken:
- What I'd do differently:
