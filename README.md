# Frontend Interview Prep

A 15-day plan (Wed 2 Dec – Wed 16 Dec 2026) covering all 16 sections of the [2026 frontend question bank](https://claude.ai/artifact/4GeV2VWA9SXbCDQaJY3wDM). It comes with:

- A starter file and tests for every coding problem.
- One app that holds all the machine-coding builds.
- A tracker that measures how efficiently each day goes.

**Live tracker:** https://abhi9910348188-tech.github.io/frontend-prep/

## Setup (once)

```bash
git clone https://github.com/abhi9910348188-tech/frontend-prep.git
cd frontend-prep
npm run setup          # installs the machine-coding app's packages
code .                 # open in VS Code → accept the recommended extensions
```

The recommended VS Code extensions are:

- **Node.js Testing:** JS and DSA tests appear in the Testing sidebar.
- **Vitest:** React and TypeScript tests.
- **Excalidraw:** system-design diagrams inside VS Code.
- **Prettier:** formats your code.

AI inline suggestions are switched off for this repo to match interview conditions. Turn them back on in `.vscode/settings.json`.

## What's where

| Path | What you do there | Days |
| --- | --- | --- |
| [practice/js/](practice/js/README.md) | Polyfills and utilities: fill in the stub until its tests pass | 1–5 |
| [practice/dsa/](practice/dsa/README.md) | One DSA problem a day, with tests | 1–11 |
| [practice/machine-coding/](practice/machine-coding/README.md) | All UI builds in one React + TS app with a fake backend; Day 6 hooks; Day 8 TS exercises | Every afternoon |
| [practice/system-design/](practice/system-design/) | One write-up per design prompt + architecture topics; diagrams in `diagrams/` | 11–12, 15 |
| [practice/notes/](practice/notes/) | Every theory question from the bank, grouped by section, ready for your answers | Every morning |
| [practice/behavioral/](practice/behavioral/STORIES.md) | STAR stories and the "why are you leaving" answer | 10, 14 |
| [plan/](plan/README.md) | The plan as markdown: one file per day, each linking to that day's files | |
| [tracker/](tracker/) | The progress tracker (also live on GitHub Pages) | |

## Commands

| Command | What it does |
| --- | --- |
| `npm run day -- 3` | Run every JS + DSA test for Day 3 (add `--watch` to re-run on save) |
| `npm run js` / `npm run dsa` | Run all JS / all DSA tests |
| `npm run mc` | Start the machine-coding app at http://localhost:5173 |
| `npm run mc:test` | Vitest watch mode for hooks and build tests |
| `npm run mc:types` | Check the Day 8 TypeScript exercises |
| `npm start` | Serve the tracker locally |
| `npm test` | Check the plan data and tracker scoring logic |

## A day in practice

1. **Morning:** open the tracker. The Today tab shows the tasks, the time blocks, and **Your files** for the day, each with an Open in VS Code link.
2. **Concepts block:** answer that day's questions in `practice/notes/`, then say each answer out loud.
3. **JS + DSA blocks:** open the stub, write your approach as a comment, solve it, and run `npm run day -- N --watch` until everything is green.
4. **Machine-coding block:** run `npm run mc`, pick the build, and use a 90-minute timer.
5. **Evening:** commit and push. Your code is saved to GitHub, and pushing it each day also shows recruiters steady progress.

   ```bash
   git add -A && git commit -m "Day 3" && git push
   ```

Press Start/Stop on each block in the tracker as you go. It turns your day into a score out of 100.

## How the tracker measures efficiency

**Day score (0–100)** = 50% tasks done + 30% focus time vs the 10h 45m plan (capped at 100%) + 20% job-search target (5 applications and 3 referrals a day).

- A score of 60+ keeps your streak going, and 75+ is a strong day.
- The Dashboard shows focus efficiency per block, tasks carried over, and confidence per section.
- Progress is saved in the browser you use (localStorage). Use **Export backup** every few days, and **Import backup** to move to another browser.
- To get Open in VS Code links on the live site, set your repo folder once at the bottom of the tracker. Opening `tracker/index.html` from disk works it out automatically.

## Changing the plan

Edit `tracker/plan-data.js` (tasks, files, targets), then run `npm run plan:md` and `npm test`. The test also checks that every file the plan links to exists.
