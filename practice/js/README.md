# JS coding practice (Days 1–5)

Each problem has two files:

- `name.mjs` is your solution. It starts as a stub that throws `Not implemented`. The comment at the top is the problem statement.
- `name.test.mjs` holds the tests. They fail until your solution is right. Add your own edge cases at the bottom.

## Run tests

```bash
npm run day -- 3            # every JS + DSA test for Day 3
npm run day -- 3 --watch    # re-run on every save
npm run js                  # all JS problems
node --test practice/js/day-01/debounce.test.mjs   # one problem
```

In VS Code, the **Testing** sidebar (flask icon) lists every test once you install the recommended *Node.js Testing* extension. Click ▶ to run a test, or the bug icon to debug it with breakpoints. You can also open a test file and press F5 → "Debug current test file".

## Rules

- No AI and no autocomplete while solving. Both are switched off in this repo's VS Code settings.
- Write your approach as a comment first, the way you'd say it to an interviewer.
- Time yourself and write the time in the file's header comment.
- Commit after each problem: `git add -A && git commit -m "js: debounce"`.

## Problems

| Day | File | Asked at |
| --- | --- | --- |
| 1 | [debounce](day-01/debounce.mjs), [throttle](day-01/throttle.mjs) | Razorpay, Discord, Snowflake |
| 1 | [memoize](day-01/memoize.mjs), [curry](day-01/curry.mjs) | Tekion |
| 2 | [bind polyfill](day-02/bind.mjs) | Rippling |
| 2 | [Map polyfill](day-02/my-map.mjs) | Razorpay |
| 2 | [getElementsByClassName](day-02/get-elements-by-class-name.mjs) | Discord |
| 2 | [Event emitter](day-02/event-emitter.mjs) | Discord, Rippling, Snowflake |
| 3 | [Promise.all / allSettled / race / any](day-03/promise-combinators.mjs) | Tekion, Atlassian, Rippling |
| 3 | [Concurrency limit, ordered results](day-03/run-with-limit.mjs) | Fancode, Rippling |
| 3 | [setAllTimeout / clearAllTimeout](day-03/set-all-timeout.mjs) | Fancode |
| 4 | [flat](day-04/flat.mjs), [flatten by level](day-04/flatten-priority.mjs) | Tekion, JobTwine, Freshworks, Rippling |
| 4 | [reduce](day-04/reduce.mjs) | Tekion, Arctic Wolf |
| 4 | [deep clone](day-04/deep-clone.mjs), [JSON.stringify](day-04/stringify.mjs) | Snowflake |
| 4 | [remove circular refs](day-04/remove-circular.mjs) | Fancode |
| 4 | [count nested comments](day-04/count-comments.mjs) | Rippling |
| 5 | [rate limiters](day-05/rate-limiter.mjs) | Google L5 |
| 5 | [cached fetcher with dedupe](day-05/cached-fetcher.mjs) | Fancode, Databricks |
| 5 | [undo/redo](day-05/command-history.mjs) | Snowflake |
| 5 | [snapshot Set](day-05/snapshot-set.mjs), [KV store with metrics](day-05/kv-metrics.mjs) | Databricks |

For a problem that isn't listed, copy [_template.mjs](_template.mjs).
