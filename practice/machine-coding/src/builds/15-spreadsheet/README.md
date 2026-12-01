# Spreadsheet with formulas

Day 15 · asked at Discord

## Requirements

- A 10×10 grid (columns A–J, rows 1–10). Click a cell to edit; Enter commits.
- Values can be numbers, text, or formulas starting with `=`: `=A1+B2`, `=SUM(A1:A5)`.
- Dependent cells update when a referenced cell changes.
- Show `#ERR` for invalid formulas and `#CYCLE` for circular references.

## Interviewers check

- [ ] Recalculation only touches dependent cells (dependency graph + topological order).
- [ ] Arrow keys move the selection; typing starts an edit.

## Follow-ups

- Copy/paste ranges; column resize.

## My notes

- Time taken:
- What I'd do differently:
