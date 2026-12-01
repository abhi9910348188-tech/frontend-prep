// Available for this build:
// import { createChatServer, type ChatEvent, type ChatMessage } from "../../lib/mock-api";
import type { BuildMeta } from "../../types";

export const meta: BuildMeta = { day: 11, title: "Discord-style chat", source: "Discord" };

export default function DiscordChat() {
  // Start here. Requirements are in README.md next to this file (also shown above the build).
  return <p className="todo">Discord-style chat: not built yet.</p>;
}
