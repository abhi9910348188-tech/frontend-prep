/**
 * Undo / redo with a command history — Day 5 · asked at Snowflake
 *
 * class CommandHistory
 *   constructor(initialValue)
 *   value                      → current value (getter)
 *   execute(command)           → command = { apply(value) → newValue, revert(value) → oldValue }
 *   undo() / redo()            → return true if something happened, false if there was nothing to do
 *   canUndo / canRedo          → getters
 * Executing a new command after an undo clears the redo stack.
 *
 * Follow-up: cap the history length; group commands into one undo step (typing a word).
 */
export class CommandHistory {
  constructor(initialValue) { throw new Error("Not implemented"); }
}

// Example commands for a calculator. Use them in your own experiments.
export const add = (n) => ({ apply: (v) => v + n, revert: (v) => v - n });
export const multiply = (n) => ({ apply: (v) => v * n, revert: (v) => v / n });
