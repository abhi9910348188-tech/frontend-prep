/*
 * Single source of truth for the 15-day plan.
 * Used by the tracker (browser, classic <script>) and by scripts/build-plan-md.mjs (Node).
 * Edit tasks here, then run `npm run plan:md` to regenerate the markdown in /plan.
 */
var PLAN = {
  title: "15-Day Frontend Interview Plan",
  startDate: "2026-12-02",
  questionBankUrl: "https://claude.ai/artifact/4GeV2VWA9SXbCDQaJY3wDM",
  planDocUrl: "https://claude.ai/artifact/VXNCjGwzzhAGnNyE38upvw",

  // Daily time blocks. `minutes` is the planned length; focus blocks count toward efficiency.
  blocks: [
    { id: "warmup",   label: "Warm-up",        time: "07:00–07:30", minutes: 30,  focus: true,  what: "5 output-prediction snippets + reread yesterday's notes" },
    { id: "concepts", label: "Concepts",       time: "07:30–10:30", minutes: 180, focus: true,  what: "Theory questions: read, then answer each one out loud in under 2 min" },
    { id: "js",       label: "JS coding",      time: "10:45–13:00", minutes: 135, focus: true,  what: "Polyfills and utilities from scratch, no AI or autocomplete, then edge cases" },
    { id: "mc",       label: "Machine coding", time: "14:00–16:30", minutes: 150, focus: true,  what: "Build in 90 min with a timer, 30 min edge cases, 30 min comparing with a reference" },
    { id: "dsa",      label: "DSA",            time: "17:00–18:00", minutes: 60,  focus: true,  what: "1–2 problems from section 11 or the same pattern" },
    { id: "job",      label: "Job search",     time: "20:00–21:00", minutes: 60,  focus: true,  what: "5–10 tailored applications + 3 referral messages" },
    { id: "recap",    label: "Recap",          time: "21:00–21:30", minutes: 30,  focus: true,  what: "5 lines of notes, tick tasks, read tomorrow's list" }
  ],

  targets: {
    applicationsPerDay: 5,
    referralsPerDay: 3,
    applicationsTotal: 50,
    referralsTotal: 30
  },

  // The 16 sections of the question bank, rated 1–5 for confidence in the tracker.
  sections: [
    "JavaScript concepts",
    "JS polyfills & utilities",
    "Output prediction",
    "React",
    "TypeScript",
    "HTML, CSS & browser",
    "Performance",
    "Accessibility",
    "Testing, tooling & process",
    "Machine coding",
    "DSA",
    "Frontend system design",
    "Scenario & debugging",
    "AI-era questions",
    "Behavioral & project deep-dive",
    "Company-by-company"
  ],

  phases: [
    { name: "JavaScript", days: [1, 5] },
    { name: "React & the browser", days: [6, 10] },
    { name: "System design & scenarios", days: [11, 13] },
    { name: "Interview readiness", days: [14, 15] }
  ],

  days: [
    {
      day: 1, theme: "Scope, hoisting, closures", sections: [1, 2, 3], build: "Stopwatch",
      tasks: [
        { block: "concepts", text: "var/let/const, scope and hoisting, execution context, closures (and memory leaks in SPAs), setTimeout in a for loop, == vs ===" },
        { block: "js",       text: "debounce, throttle, memoize, curry — with a real use case for each" },
        { block: "warmup",   text: "Output: hoisting traps (\"b\" in window), var vs let in a loop, closures over changed variables" },
        { block: "mc",       text: "Stopwatch with start, pause, reset (MakeMyTrip) — vanilla JS, then React" },
        { block: "dsa",      text: "Product of Array Except Self (LC 238)" },
        { block: "job",      text: "Kickoff: update resume, LinkedIn Open to Work, list 40 target companies" }
      ]
    },
    {
      day: 2, theme: "this, prototypes, events", sections: [1, 2, 3], build: "Toast notifications",
      tasks: [
        { block: "concepts", text: "this, call/apply/bind, a class method losing this (compare fixes), prototype chain, Object.create, __proto__, bubbling, capturing, delegation" },
        { block: "js",       text: "bind polyfill with partial args, Map polyfill, getElementsByClassName, event emitter (subscribe/unsubscribe/emit/once)" },
        { block: "warmup",   text: "Output: this in regular vs arrow fns, coercion ([] + {}, '5' - 1, null == undefined), [10,10,10].map(parseInt)" },
        { block: "mc",       text: "Toast notifications with manual and timed dismissal (OpenAI)" },
        { block: "dsa",      text: "Stock Span I (Freshworks)" }
      ]
    },
    {
      day: 3, theme: "Event loop and Promises", sections: [1, 2, 3], build: "Debounced search + AbortController",
      tasks: [
        { block: "concepts", text: "Event loop, microtasks vs macrotasks, queueMicrotask vs setTimeout, Promises, Promise.all vs allSettled" },
        { block: "js",       text: "Polyfill Promise.all, allSettled, race, any; promise concurrency limit (Fancode); ordered task runner (Rippling); setAllTimeout/clearAllTimeout" },
        { block: "warmup",   text: "Output: 10 snippets mixing console.log, setTimeout, Promise.then, async/await" },
        { block: "mc",       text: "Debounced search with AbortController cancelling stale requests (MakeMyTrip)" },
        { block: "dsa",      text: "Minimum platforms for a railway station (MakeMyTrip)" }
      ]
    },
    {
      day: 4, theme: "Data utilities, modules, bundlers", sections: [1, 2], build: "File explorer",
      tasks: [
        { block: "concepts", text: "Module systems, what a bundler does, DI in Webpack, currying and memoization theory" },
        { block: "js",       text: "flat for n levels (+ on prototype), priority flatten (Rippling), reduce polyfill, deep clone, JSON.stringify subset, remove circular refs, count nested comments" },
        { block: "mc",       text: "Folder structure / file explorer with expand and collapse (JobTwine, Swiggy)" },
        { block: "dsa",      text: "Longest increasing subsequence (Uber)" }
      ]
    },
    {
      day: 5, theme: "JS systems + Phase 1 test", sections: [2, 3], build: "Todo with end date",
      tasks: [
        { block: "js",       text: "Rate limiter: fixed/sliding window, token/leaky bucket (Google L5); request cache with dedupe (Fancode); undo/redo (Snowflake); snapshot Set (Databricks)" },
        { block: "concepts", text: "Phase 1 test (90 min timed): 20 output snippets + 3 random polyfills — misses go to catch-up" },
        { block: "mc",       text: "Todo CRUD with optional end date, saved to localStorage (Fancode, JobTwine)" },
        { block: "dsa",      text: "LFU Cache (LC 460)" },
        { block: "recap",    text: "Catch-up: everything unfinished from Days 1–4" }
      ]
    },
    {
      day: 6, theme: "React internals and hooks", sections: [4], build: "Multiple counters + grid of lights",
      tasks: [
        { block: "concepts", text: "State change walkthrough, re-renders, reconciliation and keys, Fiber, virtual DOM critique, Shadow vs virtual DOM, rules of hooks, useRef vs useState, useEffect misuse, stale closures, useMemo/useCallback/React.memo" },
        { block: "js",       text: "Custom hooks: useDebounce, usePrevious, useFetch, useLocalStorage" },
        { block: "mc",       text: "Multiple counters on click (Uber), then grid of lights with counters (Rippling)" },
        { block: "dsa",      text: "Max-sum subarray with equal first and last elements (Google L5)" }
      ]
    },
    {
      day: 7, theme: "React state and architecture", sections: [4], build: "Config-driven data table + portal modal",
      tasks: [
        { block: "concepts", text: "Context, Redux vs Zustand vs MobX vs Recoil, client vs server state, React Query/SWR, RSC vs SSR, Suspense, offline cart state, memory leaks, React Native (1 page)" },
        { block: "js",       text: "Code-review drill: write a buggy component (keys, conditional hooks, context re-renders), then fix it out loud" },
        { block: "mc",       text: "Data table from column config: sort, pagination, loading/empty/error + modal via React Portal (Snowflake)" },
        { block: "recap",    text: "Prepare \"Why does your React implementation work?\" (OpenAI) for every build so far" },
        { block: "dsa",      text: "Coin change returning -1 + tiered rate-table total (Microsoft)" }
      ]
    },
    {
      day: 8, theme: "TypeScript + streaming UI", sections: [5, 14], build: "ChatGPT-style streaming chat",
      tasks: [
        { block: "concepts", text: "interface vs type, generics, discriminated unions for request state, Pick/Omit (implement Omit), conditional and mapped types" },
        { block: "js",       text: "Typed generic useFetch<T>; write Omit, Partial, Readonly yourself" },
        { block: "mc",       text: "ChatGPT-style UI around a streaming function: char-by-char render, new request mid-stream (OpenAI)" },
        { block: "mc",       text: "If time: paginated list with Load more, then infinite scroll via IntersectionObserver (Rippling)" },
        { block: "dsa",      text: "Grid path counting + min-cost path" }
      ]
    },
    {
      day: 9, theme: "HTML, CSS, browser", sections: [6], build: "Vanilla widgets + nested comments",
      tasks: [
        { block: "concepts", text: "All 18 of section 6: semantic HTML, left vs transform, async vs defer, specificity, stacking context, Grid vs Flex (auto-fill/minmax), container queries, paint/layout/composite, URL → pixels, CORS, cache headers" },
        { block: "js",       text: "CSS-only tooltip (Freshworks); center a div 3 ways; one layout in Flexbox and in Grid" },
        { block: "mc",       text: "Plain HTML/CSS/JS (Flipkart): accordion, tabs, star rating, carousel, then nested comment list rendered iteratively (Databricks)" },
        { block: "dsa",      text: "Word search + trie lookup" }
      ]
    },
    {
      day: 10, theme: "Performance + accessibility", sections: [7, 8], build: "Accessible typeahead",
      tasks: [
        { block: "concepts", text: "Perf: slow-page diagnosis, Core Web Vitals (INP), LCP 6.2 s, CLS after deploy, 280 KB moment.js, code splitting, 10k rows (virtualization, workers)" },
        { block: "concepts", text: "A11y: semantic HTML vs ARIA, accessible dropdown, WCAG AA contrast (4.5:1), modal focus trap + return, announcing errors and toasts" },
        { block: "mc",       text: "Typeahead: keyboard nav, ARIA roles, caching + expiry, retry, race handling (Databricks)" },
        { block: "recap",    text: "Write your own performance STAR story with real numbers (Microsoft)" },
        { block: "dsa",      text: "Longest path in a grid without revisits (Google L5)" },
        { block: "recap",    text: "Catch-up: everything unfinished from Days 6–9" }
      ]
    },
    {
      day: 11, theme: "System design 1: feed, chat, transport", sections: [12], build: "Discord-style chat",
      tasks: [
        { block: "concepts", text: "Design: infinite news feed with ads; autocomplete component API (UiPath); real-time chat with optimistic updates, presence, typing (Discord)" },
        { block: "concepts", text: "WebSockets vs SSE vs WebRTC, GraphQL vs REST, retries/backoff/circuit breaker, local vs global state, event-driven architecture" },
        { block: "mc",       text: "Discord-like chat: composer, list, edit/delete/retry, send status, typing indicator" },
        { block: "dsa",      text: "Validate Sudoku + validate Tic Tac Toe" }
      ]
    },
    {
      day: 12, theme: "System design 2: large apps", sections: [12], build: "Nested checkbox tree + OTP input",
      tasks: [
        { block: "concepts", text: "Design: collaborative editor, video streaming + YouTube captions, calendar (OpenAI), financial dashboard (Microsoft), 10k-point dashboard (Snowflake), ChatGPT playground" },
        { block: "concepts", text: "Micro-frontends + Module Federation, design system, offline-first/PWA, SSR + RSC hydration, jQuery → React migration, feature flags" },
        { block: "recap",    text: "Draw your last project's architecture and explain it in 5 minutes (MakeMyTrip)" },
        { block: "mc",       text: "Nested checkbox tree + OTP input" }
      ]
    },
    {
      day: 13, theme: "Testing, debugging, AI-era", sections: [9, 13, 14], build: "Tic Tac Toe M×N with tests",
      tasks: [
        { block: "concepts", text: "Section 9: fetch-on-mount test, test pyramid, fast E2E, monorepos, CI/CD + canary, flags and A/B, monitoring, Git conflicts" },
        { block: "concepts", text: "Section 13: a 4-step answer for all 18 scenarios — reproduce → isolate (DevTools) → fix → prevent" },
        { block: "recap",    text: "Section 14: honest answers on how you use AI tools, token usage, the frontend role with AI" },
        { block: "mc",       text: "Configurable M×N Tic Tac Toe with win detection (Databricks) + React Testing Library tests" },
        { block: "recap",    text: "Catch-up: everything unfinished from Days 11–12" }
      ]
    },
    {
      day: 14, theme: "Behavioral + target companies", sections: [15, 16], build: "Kanban with drag and drop",
      tasks: [
        { block: "concepts", text: "Write 8 STAR stories: failure, conflict, ownership, end-to-end project, proud project, what went wrong, mentoring, perf win" },
        { block: "concepts", text: "30-second answers: \"Why are you leaving?\" + \"Why this company?\" + \"Greatest challenge in frontend?\"" },
        { block: "js",       text: "Pick 5 target companies from section 16 and redo their exact questions" },
        { block: "recap",    text: "Mock 1: 60-min JS + React with a friend or Pramp, camera on" },
        { block: "mc",       text: "Kanban board with drag and drop" }
      ]
    },
    {
      day: 15, theme: "Full mock loop", sections: [16], build: "Unseen build in 90 min",
      tasks: [
        { block: "js",       text: "09:00–10:00 JS mock: 2 unseen polyfills + 5 output questions" },
        { block: "mc",       text: "10:30–12:00 Unseen build in 90 min: 2048, spreadsheet formulas, or keyboard checkerboard" },
        { block: "concepts", text: "14:00–15:00 System design mock on an unpracticed section 12 prompt" },
        { block: "concepts", text: "15:30–16:00 Behavioral mock: 3 random STAR stories" },
        { block: "recap",    text: "16:30–18:00 Weak-spots list + set up the post-plan maintenance routine" }
      ]
    }
  ],

  rules: [
    "Apply from Day 1, not Day 16. Aim for 50+ applications and 30+ referral messages by Day 15.",
    "The job-search hour is fixed. If study runs late, cut study, not job search or family time.",
    "Say it out loud. Record a 2-minute answer for any concept that feels shaky.",
    "Write code before checking answers. AI or solutions only after your own attempt.",
    "Catch-up has fixed slots on Days 5, 10 and 13. Don't move the whole plan.",
    "If an interview gets booked, spend the day before on that company's row in section 16.",
    "Sleep 7 hours and walk 30 minutes every day."
  ]
};

// Give every task a stable id: d<day>-t<index>.
PLAN.days.forEach(function (d) {
  d.tasks.forEach(function (t, i) { t.id = "d" + d.day + "-t" + i; });
});

if (typeof module !== "undefined" && module.exports) module.exports = PLAN;
