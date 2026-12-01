# File explorer

Day 4 · asked at JobTwine, Swiggy

## Requirements

- Render `FILE_TREE` from `lib/data` as a nested tree; folders before files, alphabetical.
- Click a folder to expand/collapse it. Indentation shows depth.
- Add file / add folder / rename / delete on any folder.
- Empty folders show "(empty)" when expanded.

## Interviewers check

- [ ] Keyboard: arrow keys move, Right expands, Left collapses, Enter selects (`role="tree"`, `treeitem`, `aria-expanded`).
- [ ] State is immutable updates, not mutation of FILE_TREE.
- [ ] Works for 1,000+ nodes without lag.

## Follow-ups

- Drag and drop to move items.
- Persist to localStorage.

## My notes

- Time taken:
- What I'd do differently:
