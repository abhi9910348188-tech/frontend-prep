/**
 * Fake backend for machine-coding practice. Every call has random latency (so responses can
 * come back OUT OF ORDER, which is what race-condition questions are about), supports
 * AbortSignal, and can fail on purpose via `failRate`.
 *
 * Import what a build needs:  import { searchCountries } from "../../lib/mock-api";
 */

// ---------- helpers ----------

export function abortError(): DOMException {
  return new DOMException("The operation was aborted.", "AbortError");
}

export function isAbortError(e: unknown): boolean {
  return e instanceof DOMException && e.name === "AbortError";
}

/** Resolves after `ms`, or rejects with an AbortError as soon as `signal` aborts. */
export function delay(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(abortError());
    const id = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    function onAbort() {
      clearTimeout(id);
      reject(abortError());
    }
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);

export interface RequestOptions {
  signal?: AbortSignal;
  /** 0–1. Chance the request fails with a "Server error". Default 0. */
  failRate?: number;
  /** [min, max] latency in ms. */
  latency?: [number, number];
}

async function simulate(opts: RequestOptions, defaultLatency: [number, number]) {
  const [min, max] = opts.latency ?? defaultLatency;
  await delay(randomBetween(min, max), opts.signal);
  if (Math.random() < (opts.failRate ?? 0)) throw new Error("Server error (simulated). Try again.");
}

// ---------- search / typeahead (Days 3, 10) ----------

export const COUNTRIES = [
  "Argentina", "Australia", "Austria", "Bangladesh", "Belgium", "Bhutan", "Brazil", "Canada", "Chile", "China",
  "Colombia", "Croatia", "Czechia", "Denmark", "Egypt", "Estonia", "Finland", "France", "Germany", "Ghana",
  "Greece", "Hungary", "Iceland", "India", "Indonesia", "Ireland", "Israel", "Italy", "Japan", "Kenya",
  "Latvia", "Lithuania", "Malaysia", "Maldives", "Mexico", "Morocco", "Nepal", "Netherlands", "New Zealand", "Nigeria",
  "Norway", "Oman", "Pakistan", "Peru", "Philippines", "Poland", "Portugal", "Qatar", "Romania", "Rwanda",
  "Saudi Arabia", "Singapore", "South Africa", "South Korea", "Spain", "Sri Lanka", "Sweden", "Switzerland", "Thailand", "Turkey",
  "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Vietnam", "Zambia", "Zimbabwe",
];

/**
 * Case-insensitive "contains" search. Latency 100–900 ms by default, so a slow
 * response for "in" can arrive AFTER a fast one for "ind" — handle it.
 */
export async function searchCountries(query: string, opts: RequestOptions = {}): Promise<string[]> {
  await simulate(opts, [100, 900]);
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return COUNTRIES.filter((c) => c.toLowerCase().includes(q)).slice(0, 10);
}

// ---------- paginated feed (Day 8 infinite scroll) ----------

export interface Post {
  id: number;
  title: string;
  body: string;
  author: string;
}

const AUTHORS = ["Asha", "Ben", "Chen", "Divya", "Elif", "Farid", "Grace", "Hiro"];
const TOTAL_POSTS = 200;

export interface Page<T> {
  items: T[];
  nextPage: number | null;
  total: number;
}

/** Pages start at 1. Returns nextPage = null on the last page. */
export async function fetchPosts(page: number, pageSize = 20, opts: RequestOptions = {}): Promise<Page<Post>> {
  await simulate(opts, [300, 800]);
  const start = (page - 1) * pageSize;
  const items: Post[] = [];
  for (let id = start + 1; id <= Math.min(start + pageSize, TOTAL_POSTS); id++) {
    items.push({
      id,
      title: `Post #${id}`,
      body: `This is the body of post ${id}. `.repeat(1 + (id % 4)),
      author: AUTHORS[id % AUTHORS.length],
    });
  }
  return { items, nextPage: start + pageSize < TOTAL_POSTS ? page + 1 : null, total: TOTAL_POSTS };
}

// ---------- users table (Day 7 data table) ----------

export interface User {
  id: number;
  name: string;
  email: string;
  role: "Engineer" | "Designer" | "Manager" | "Analyst";
  department: "Platform" | "Payments" | "Growth" | "Support";
  salary: number;
  joined: string; // YYYY-MM-DD
  active: boolean;
}

const FIRST = ["Aarav", "Bea", "Carlos", "Dina", "Eitan", "Fatima", "Gopal", "Hana", "Ivan", "Jia", "Kofi", "Lena", "Mateo", "Nia", "Omar", "Priya", "Quinn", "Ravi", "Sara", "Tomás"];
const LAST = ["Shah", "Kim", "Silva", "Novak", "Okafor", "Rossi", "Iyer", "Sato", "Müller", "Haddad"];
const ROLES: User["role"][] = ["Engineer", "Designer", "Manager", "Analyst"];
const DEPTS: User["department"][] = ["Platform", "Payments", "Growth", "Support"];

export const USERS: User[] = Array.from({ length: 57 }, (_, i) => {
  const first = FIRST[(i * 7) % FIRST.length];
  const last = LAST[(i * 3) % LAST.length];
  return {
    id: i + 1,
    name: `${first} ${last}`,
    email: `${first.toLowerCase()}.${last.toLowerCase().replace(/[^a-z]/g, "")}${i}@example.com`,
    role: ROLES[(i * 5) % ROLES.length],
    department: DEPTS[(i * 11) % DEPTS.length],
    salary: 40000 + ((i * 7919) % 90) * 1000,
    joined: `20${15 + (i % 11)}-${String(1 + (i % 12)).padStart(2, "0")}-${String(1 + ((i * 13) % 28)).padStart(2, "0")}`,
    active: i % 6 !== 0,
  };
});

export async function fetchUsers(opts: RequestOptions = {}): Promise<User[]> {
  await simulate(opts, [400, 1000]);
  return USERS.map((u) => ({ ...u }));
}

// ---------- streaming chat (Day 8, OpenAI-style) ----------

const REPLIES = [
  "Sure! A closure is a function bundled with references to the variables in scope where it was created. It keeps those variables alive after the outer function returns.",
  "Great question. The event loop takes one macrotask, runs it to completion, then drains every microtask (promise callbacks) before rendering and picking the next macrotask.",
  "Here is a short plan: 1) clarify requirements, 2) sketch components and state, 3) build the happy path, 4) handle loading, empty and error states, 5) polish keyboard and focus.",
  "Debounce waits for a pause in calls; throttle limits how often a function can run. Use debounce for search inputs and throttle for scroll handlers.",
];

/**
 * Streams a canned reply one character at a time (10–40 ms each). Stop early by aborting
 * `signal`: the generator then throws an AbortError. Use it like:
 *
 *   for await (const chunk of streamReply(prompt, controller.signal)) setText((t) => t + chunk);
 */
export async function* streamReply(prompt: string, signal?: AbortSignal): AsyncGenerator<string> {
  await delay(randomBetween(200, 500), signal); // "thinking"
  let hash = 0;
  for (const ch of prompt) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  const reply = REPLIES[hash % REPLIES.length];
  for (const ch of reply) {
    await delay(randomBetween(10, 40), signal);
    yield ch;
  }
}

// ---------- real-time chat server (Day 11, Discord-style) ----------

export interface ChatMessage {
  id: string;
  author: string;
  text: string;
  sentAt: number;
}

export type ChatEvent =
  | { type: "message"; message: ChatMessage }
  | { type: "typing"; author: string; isTyping: boolean }
  | { type: "presence"; author: string; online: boolean }
  | { type: "connection"; status: "connected" | "disconnected" };

const BOTS = ["Maya", "Leo", "Zara"];
const BOT_LINES = ["anyone tried the new build?", "lgtm 👍", "can someone review my PR?", "lunch?", "deploy is green", "brb"];

/**
 * A fake WebSocket-like server.
 * - send(text): resolves with the stored message (id, sentAt) after 300–1200 ms, or rejects (20% of the time).
 * - subscribe(listener): bots send messages, typing indicators and presence changes. Every ~30 s the
 *   connection drops for 3 s (a "disconnected" then "connected" event) so you can practise reconnect UI.
 *   Returns an unsubscribe function — call it on unmount.
 */
export function createChatServer(opts: { failRate?: number } = {}) {
  const listeners = new Set<(e: ChatEvent) => void>();
  const emit = (e: ChatEvent) => listeners.forEach((l) => l(e));
  let timers: ReturnType<typeof setTimeout>[] = [];
  let online = true;
  let counter = 0;

  function scheduleBot() {
    const t = setTimeout(() => {
      const author = BOTS[Math.floor(Math.random() * BOTS.length)];
      emit({ type: "typing", author, isTyping: true });
      const t2 = setTimeout(() => {
        emit({ type: "typing", author, isTyping: false });
        if (online) {
          emit({ type: "message", message: { id: `srv-${++counter}`, author, text: BOT_LINES[Math.floor(Math.random() * BOT_LINES.length)], sentAt: Date.now() } });
        }
        scheduleBot();
      }, randomBetween(1200, 2500));
      timers.push(t2);
    }, randomBetween(3000, 8000));
    timers.push(t);
  }

  function scheduleDisconnect() {
    const t = setTimeout(() => {
      online = false;
      emit({ type: "connection", status: "disconnected" });
      const t2 = setTimeout(() => {
        online = true;
        emit({ type: "connection", status: "connected" });
        scheduleDisconnect();
      }, 3000);
      timers.push(t2);
    }, 30000);
    timers.push(t);
  }

  return {
    async send(text: string): Promise<ChatMessage> {
      await delay(randomBetween(300, 1200));
      if (!online) throw new Error("Not connected");
      if (Math.random() < (opts.failRate ?? 0.2)) throw new Error("Failed to send (simulated)");
      return { id: `srv-${++counter}`, author: "You", text, sentAt: Date.now() };
    },
    subscribe(listener: (e: ChatEvent) => void): () => void {
      listeners.add(listener);
      if (listeners.size === 1) {
        BOTS.forEach((author) => emit({ type: "presence", author, online: true }));
        scheduleBot();
        scheduleDisconnect();
      }
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) {
          timers.forEach(clearTimeout);
          timers = [];
        }
      };
    },
  };
}
