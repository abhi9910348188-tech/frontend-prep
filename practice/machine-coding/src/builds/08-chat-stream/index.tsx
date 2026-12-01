// Available for this build:
// import { streamReply, isAbortError } from "../../lib/mock-api";
import type { BuildMeta } from "../../types";

export const meta: BuildMeta = { day: 8, title: "ChatGPT-style streaming chat", source: "OpenAI" };

export default function StreamingChat() {
  // Start here. Requirements are in README.md next to this file (also shown above the build).
  return <p className="todo">ChatGPT-style streaming chat: not built yet.</p>;
}
