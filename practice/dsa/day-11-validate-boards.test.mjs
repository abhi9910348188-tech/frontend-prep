import { test } from "node:test";
import assert from "node:assert/strict";
import { isValidSudoku, validTicTacToe } from "./day-11-validate-boards.mjs";

const sudoku = () => [
  ["5", "3", ".", ".", "7", ".", ".", ".", "."],
  ["6", ".", ".", "1", "9", "5", ".", ".", "."],
  [".", "9", "8", ".", ".", ".", ".", "6", "."],
  ["8", ".", ".", ".", "6", ".", ".", ".", "3"],
  ["4", ".", ".", "8", ".", "3", ".", ".", "1"],
  ["7", ".", ".", ".", "2", ".", ".", ".", "6"],
  [".", "6", ".", ".", ".", ".", "2", "8", "."],
  [".", ".", ".", "4", "1", "9", ".", ".", "5"],
  [".", ".", ".", ".", "8", ".", ".", "7", "9"],
];

test("sudoku", () => {
  assert.equal(isValidSudoku(sudoku()), true);
  const bad = sudoku();
  bad[0][0] = "8"; // same box as the 8 at [2][2]
  assert.equal(isValidSudoku(bad), false);
  const badBoxOnly = sudoku();
  badBoxOnly[1][1] = "9"; // row 1 already has a 9
  assert.equal(isValidSudoku(badBoxOnly), false);
});

test("tic tac toe", () => {
  assert.equal(validTicTacToe(["O  ", "   ", "   "]), false, "O cannot move first");
  assert.equal(validTicTacToe(["XOX", " X ", "   "]), false, "X has two extra moves");
  assert.equal(validTicTacToe(["XOX", "O O", "XOX"]), true);
  assert.equal(validTicTacToe(["XXX", "   ", "OOO"]), false, "both cannot win");
  assert.equal(validTicTacToe(["XXX", "OO ", "   "]), true);
  assert.equal(validTicTacToe(["XXX", "OOO", "X  "]), false);
  assert.equal(validTicTacToe(["OOO", "XX ", "X X"]), false, "O won but X kept playing");
});
