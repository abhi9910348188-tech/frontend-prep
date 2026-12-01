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
  repoUrl: "https://github.com/abhi9910348188-tech/frontend-prep",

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
      files: ["practice/js/day-01/curry.mjs", "practice/js/day-01/debounce.mjs", "practice/js/day-01/memoize.mjs", "practice/js/day-01/throttle.mjs", "practice/dsa/day-01-product-except-self.mjs", "practice/machine-coding/src/builds/01-stopwatch/index.tsx", "practice/machine-coding/vanilla/stopwatch/app.js", "practice/notes/01-javascript-concepts.md", "practice/notes/03-output-prediction.md"],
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
      files: ["practice/js/day-02/bind.mjs", "practice/js/day-02/event-emitter.mjs", "practice/js/day-02/get-elements-by-class-name.mjs", "practice/js/day-02/my-map.mjs", "practice/dsa/day-02-stock-span.mjs", "practice/machine-coding/src/builds/02-toast/index.tsx", "practice/notes/01-javascript-concepts.md", "practice/notes/03-output-prediction.md"],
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
      files: ["practice/js/day-03/promise-combinators.mjs", "practice/js/day-03/run-with-limit.mjs", "practice/js/day-03/set-all-timeout.mjs", "practice/dsa/day-03-min-platforms.mjs", "practice/machine-coding/src/builds/03-debounced-search/index.tsx", "practice/notes/01-javascript-concepts.md", "practice/notes/03-output-prediction.md"],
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
      files: ["practice/js/day-04/count-comments.mjs", "practice/js/day-04/deep-clone.mjs", "practice/js/day-04/flat.mjs", "practice/js/day-04/flatten-priority.mjs", "practice/js/day-04/reduce.mjs", "practice/js/day-04/remove-circular.mjs", "practice/js/day-04/stringify.mjs", "practice/dsa/day-04-longest-increasing-subsequence.mjs", "practice/machine-coding/src/builds/04-file-explorer/index.tsx", "practice/notes/01-javascript-concepts.md"],
      tasks: [
        { block: "concepts", text: "Module systems, what a bundler does, DI in Webpack, currying and memoization theory" },
        { block: "js",       text: "flat for n levels (+ on prototype), priority flatten (Rippling), reduce polyfill, deep clone, JSON.stringify subset, remove circular refs, count nested comments" },
        { block: "mc",       text: "Folder structure / file explorer with expand and collapse (JobTwine, Swiggy)" },
        { block: "dsa",      text: "Longest increasing subsequence (Uber)" }
      ]
    },
    {
      day: 5, theme: "JS systems + Phase 1 test", sections: [2, 3], build: "Todo with end date",
      files: ["practice/js/day-05/cached-fetcher.mjs", "practice/js/day-05/command-history.mjs", "practice/js/day-05/kv-metrics.mjs", "practice/js/day-05/rate-limiter.mjs", "practice/js/day-05/snapshot-set.mjs", "practice/dsa/day-05-lfu-cache.mjs", "practice/machine-coding/src/builds/05-todo/index.tsx", "practice/notes/03-output-prediction.md"],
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
      files: ["practice/machine-coding/src/hooks/useDebounce.ts", "practice/machine-coding/src/hooks/usePrevious.ts", "practice/machine-coding/src/hooks/useLocalStorage.ts", "practice/machine-coding/src/hooks/useFetch.ts", "practice/machine-coding/src/builds/06-counters/index.tsx", "practice/machine-coding/src/builds/06-grid-of-lights/index.tsx", "practice/dsa/day-06-max-sum-equal-ends.mjs", "practice/notes/04-react.md"],
      tasks: [
        { block: "concepts", text: "State change walkthrough, re-renders, reconciliation and keys, Fiber, virtual DOM critique, Shadow vs virtual DOM, rules of hooks, useRef vs useState, useEffect misuse, stale closures, useMemo/useCallback/React.memo" },
        { block: "js",       text: "Custom hooks: useDebounce, usePrevious, useFetch, useLocalStorage" },
        { block: "mc",       text: "Multiple counters on click (Uber), then grid of lights with counters (Rippling)" },
        { block: "dsa",      text: "Max-sum subarray with equal first and last elements (Google L5)" }
      ]
    },
    {
      day: 7, theme: "React state and architecture", sections: [4], build: "Config-driven data table + portal modal",
      files: ["practice/machine-coding/src/builds/07-data-table/index.tsx", "practice/dsa/day-07-coin-change.mjs", "practice/notes/04-react.md"],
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
      files: ["practice/machine-coding/src/exercises/utility-types.ts", "practice/machine-coding/src/hooks/useFetch.ts", "practice/machine-coding/src/builds/08-chat-stream/index.tsx", "practice/machine-coding/src/builds/08-infinite-scroll/index.tsx", "practice/dsa/day-08-grid-paths.mjs", "practice/notes/05-typescript.md", "practice/notes/14-ai-era.md"],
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
      files: ["practice/machine-coding/vanilla/accordion/app.js", "practice/machine-coding/vanilla/tabs/app.js", "practice/machine-coding/vanilla/star-rating/app.js", "practice/machine-coding/vanilla/carousel/app.js", "practice/machine-coding/vanilla/nested-comments/app.js", "practice/dsa/day-09-word-search-trie.mjs", "practice/notes/06-html-css-browser.md"],
      tasks: [
        { block: "concepts", text: "All 18 of section 6: semantic HTML, left vs transform, async vs defer, specificity, stacking context, Grid vs Flex (auto-fill/minmax), container queries, paint/layout/composite, URL → pixels, CORS, cache headers" },
        { block: "js",       text: "CSS-only tooltip (Freshworks); center a div 3 ways; one layout in Flexbox and in Grid" },
        { block: "mc",       text: "Plain HTML/CSS/JS (Flipkart): accordion, tabs, star rating, carousel, then nested comment list rendered iteratively (Databricks)" },
        { block: "dsa",      text: "Word search + trie lookup" }
      ]
    },
    {
      day: 10, theme: "Performance + accessibility", sections: [7, 8], build: "Accessible typeahead",
      files: ["practice/machine-coding/src/builds/10-typeahead/index.tsx", "practice/dsa/day-10-longest-grid-path.mjs", "practice/notes/07-performance.md", "practice/notes/08-accessibility.md", "practice/behavioral/STORIES.md"],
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
      files: ["practice/system-design/day-11-news-feed.md", "practice/system-design/day-11-autocomplete-component.md", "practice/system-design/day-11-chat-app.md", "practice/system-design/day-11-12-architecture-topics.md", "practice/machine-coding/src/builds/11-discord-chat/index.tsx", "practice/dsa/day-11-validate-boards.mjs"],
      tasks: [
        { block: "concepts", text: "Design: infinite news feed with ads; autocomplete component API (UiPath); real-time chat with optimistic updates, presence, typing (Discord)" },
        { block: "concepts", text: "WebSockets vs SSE vs WebRTC, GraphQL vs REST, retries/backoff/circuit breaker, local vs global state, event-driven architecture" },
        { block: "mc",       text: "Discord-like chat: composer, list, edit/delete/retry, send status, typing indicator" },
        { block: "dsa",      text: "Validate Sudoku + validate Tic Tac Toe" }
      ]
    },
    {
      day: 12, theme: "System design 2: large apps", sections: [12], build: "Nested checkbox tree + OTP input",
      files: ["practice/system-design/day-12-calendar.md", "practice/system-design/day-12-chatgpt-playground.md", "practice/system-design/day-12-collaborative-editor.md", "practice/system-design/day-12-dashboard-10k-points.md", "practice/system-design/day-12-financial-dashboard.md", "practice/system-design/day-12-my-project-architecture.md", "practice/system-design/day-12-video-streaming-captions.md", "practice/machine-coding/src/builds/12-checkbox-tree/index.tsx", "practice/machine-coding/src/builds/12-otp-input/index.tsx"],
      tasks: [
        { block: "concepts", text: "Design: collaborative editor, video streaming + YouTube captions, calendar (OpenAI), financial dashboard (Microsoft), 10k-point dashboard (Snowflake), ChatGPT playground" },
        { block: "concepts", text: "Micro-frontends + Module Federation, design system, offline-first/PWA, SSR + RSC hydration, jQuery → React migration, feature flags" },
        { block: "recap",    text: "Draw your last project's architecture and explain it in 5 minutes (MakeMyTrip)" },
        { block: "mc",       text: "Nested checkbox tree + OTP input" }
      ]
    },
    {
      day: 13, theme: "Testing, debugging, AI-era", sections: [9, 13, 14], build: "Tic Tac Toe M×N with tests",
      files: ["practice/notes/09-testing-tooling-process.md", "practice/notes/13-scenarios-debugging.md", "practice/notes/14-ai-era.md", "practice/machine-coding/src/builds/13-tic-tac-toe/index.tsx"],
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
      files: ["practice/behavioral/STORIES.md", "practice/machine-coding/src/builds/14-kanban/index.tsx"],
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
      files: ["practice/machine-coding/src/builds/15-game-2048/index.tsx", "practice/machine-coding/src/builds/15-spreadsheet/index.tsx", "practice/machine-coding/src/builds/15-checkerboard/index.tsx", "practice/system-design/TEMPLATE.md"],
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
