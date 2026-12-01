# Frontend Interview Prep

A 15-day plan (Wed 2 Dec – Wed 16 Dec 2026) covering all 16 sections of the [2026 frontend question bank](https://claude.ai/artifact/4GeV2VWA9SXbCDQaJY3wDM), plus a tracker that measures how efficiently each day goes.

## What's here

| Path | What it is |
| --- | --- |
| [tracker/](tracker/) | The tracker app: today's tasks, focus timer per block, job-search counters, daily score, dashboard |
| [plan/](plan/README.md) | The plan as markdown: overview + one file per day (generated from `tracker/plan-data.js`) |
| [practice/js/](practice/js/README.md) | Polyfills and utilities, one file per problem, with tests |
| [practice/react/](practice/react/README.md) | Machine-coding builds, one folder per build |
| [practice/dsa/](practice/dsa/README.md) | The daily DSA problem |
| [practice/system-design/](practice/system-design/TEMPLATE.md) | One write-up per design, using the template |
| [practice/behavioral/](practice/behavioral/STORIES.md) | STAR stories and the "why are you leaving" answer |

## Open the tracker

Double-click `tracker/index.html`. It runs from the file with no install and no server.

Or serve it: `npm start`, then open http://localhost:4173.

## Daily routine

1. **Morning:** open the tracker. The Today tab shows the current day, its tasks and anything carried over.
2. **Each block:** press **Start** on the block you're working on, and **Stop** when you finish. Only one timer runs at a time. Starting a new block stops the old one, and the timer survives a page reload. You can also type minutes in directly.
3. **Tick tasks** as you finish them. Add applications and referral messages with the + buttons.
4. **21:00 recap:** set your energy (1–5), write 5 lines of notes, and check the Dashboard.
5. **Commit your practice code:** `git add -A && git commit -m "Day N"`.

## How efficiency is measured

**Day score (0–100)** = 50% tasks done + 30% focus time vs the 10h 45m plan (capped at 100%) + 20% job-search target (5 applications and 3 referrals a day).

- **60+** keeps your streak going. **75+** is a strong day.
- **Focus efficiency** = focus time logged ÷ planned, counted over completed days.
- **Where the time goes** breaks efficiency down by block, so you can see which part of the day keeps slipping.
- **Pace** counts tasks from earlier days that aren't done. Clear them in the catch-up slots on Days 5, 10 and 13.
- **Sections tab:** rate your confidence in each of the 16 sections from 1 to 5. Anything still at 1–2 by Day 13 goes on the Day 15 weak-spots list.

## Your data

Progress is saved in your browser (localStorage), so it stays on this computer and in this browser only. Use **Export backup** at the bottom of the tracker every few days. Backups (`fe-prep-backup-*.json`) are git-ignored. To move to another browser, use **Import backup**.

To preview the tracker as if it were another date, add `?today=2026-12-08` to the URL.

## Changing the plan

Edit `tracker/plan-data.js` (tasks, blocks, targets), then run:

```bash
npm run plan:md   # regenerate plan/*.md
npm test          # check the plan data and the scoring logic
```

Task ids are based on position (`d3-t1` is Day 3, second task). If you reorder tasks within a day, their ticks move with the position.
