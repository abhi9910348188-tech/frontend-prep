# Machine coding

One React + TypeScript app (Vite) holds every build, so you never lose 15 minutes to setup.

```bash
npm run setup     # once, from the repo root (installs this folder's packages)
npm run mc        # starts the app at http://localhost:5173
```

The app opens with a sidebar of every build grouped by plan day. Pick one and you'll see its requirements, then your component underneath. Edit `src/builds/<build>/index.tsx` in VS Code and the page updates as you save.

## What's here

| Path | What it is |
| --- | --- |
| `src/builds/<NN-name>/index.tsx` | Your build. Starts as a placeholder. |
| `src/builds/<NN-name>/README.md` | Requirements, what interviewers check, follow-ups, and your notes. |
| `vanilla/<name>/` | Plain HTML/CSS/JS builds (Day 9, vanilla stopwatch). Opened from the sidebar. |
| `src/lib/mock-api.ts` | Fake backend: search, paginated posts, users, streaming replies, a chat server. Random latency, abortable, can fail on purpose. |
| `src/lib/data.ts` | Sample trees: file explorer, nested comments, permissions. |
| `src/hooks/` | Day 6 custom hooks, with tests in `hooks.test.tsx`. |
| `src/exercises/utility-types.ts` | Day 8 TypeScript exercises, checked by the compiler. |

## Tests

```bash
npm run mc:test     # from the repo root: Vitest in watch mode (hooks, mock API, your build tests)
npm run mc:types    # Day 8 type exercises: no output means all correct
```

Day 13 (Tic Tac Toe) and Day 15 (2048) come with `it.todo` test lists for you to fill in.

## How to run a build (2 h 30)

1. **90 minutes with a timer.** Read the requirements, write down any assumptions, then build the happy path.
2. **30 minutes on edge cases.** Loading, empty and error states; keyboard and focus; rapid clicks; unmounting mid-request.
3. **30 minutes reviewing.** Compare against a reference, fill in "My notes" in the README, and commit.

## Builds

| Day | Build | Asked at |
| --- | --- | --- |
| 1 | Stopwatch (React + vanilla) | MakeMyTrip |
| 2 | Toast notifications | OpenAI |
| 3 | Debounced search + AbortController | MakeMyTrip |
| 4 | File explorer | JobTwine, Swiggy |
| 5 | Todo with end date | Fancode, JobTwine |
| 6 | Multiple counters; grid of lights | Uber; Rippling |
| 7 | Config-driven data table + portal modal | Snowflake |
| 8 | ChatGPT-style streaming chat; infinite scroll | OpenAI; Rippling |
| 9 | Accordion, tabs, star rating, carousel, nested comments (vanilla) | Flipkart, Databricks |
| 10 | Accessible typeahead | Databricks |
| 11 | Discord-style chat | Discord |
| 12 | Nested checkbox tree; OTP input | |
| 13 | M×N Tic Tac Toe with tests | Databricks |
| 14 | Kanban with drag and drop | |
| 15 | 2048; spreadsheet with formulas; checkerboard | Rippling; Discord; Snowflake |

**Backlog if you finish early:** modal manager, progress bar, pagination, schema-driven form (Rippling), employee directory (Rippling), SQL autocomplete (Snowflake), template autocomplete (OpenAI). To add one, create `src/builds/99-name/index.tsx` exporting `meta` (use `day: 0` for backlog) and a default component, and it appears in the sidebar.
