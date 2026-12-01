import { describe, it } from "vitest";

// Put the pure move logic in ./logic.ts and test it here before building the UI.
describe("2048 move logic", () => {
  it.todo("[2,2,2,2] slides left to [4,4,0,0]");
  it.todo("[2,0,2,4] slides left to [4,4,0,0]");
  it.todo("a tile merges at most once per move: [4,4,8,0] → [8,8,0,0]");
  it.todo("reports moved = false when nothing changes");
});
