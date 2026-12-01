// Available for this build:
// import { fetchPosts, type Post } from "../../lib/mock-api";
import type { BuildMeta } from "../../types";

export const meta: BuildMeta = { day: 8, title: "Load more \u2192 infinite scroll", source: "Rippling" };

export default function InfiniteFeed() {
  // Start here. Requirements are in README.md next to this file (also shown above the build).
  return <p className="todo">Load more → infinite scroll: not built yet.</p>;
}
