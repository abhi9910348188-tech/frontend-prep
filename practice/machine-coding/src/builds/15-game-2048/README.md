# 2048 board

Day 15 · asked at Rippling

## Requirements

- 4×4 board starting with two tiles (2 or 4).
- Arrow keys slide tiles; equal tiles merge once per move; a new tile appears after every move that changed the board.
- Score adds merged values. Detect win (2048) and game over.
- New game button.

## Interviewers check

- [ ] Move logic is a pure function (board, direction) → { board, scoreGained, moved } with unit tests.
- [ ] [2,2,2,2] slides left to [4,4,0,0], not [8,0,0,0].

## Follow-ups

- Undo one move; swipe on touch screens.

## My notes

- Time taken:
- What I'd do differently:
