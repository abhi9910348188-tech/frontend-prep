# JS coding practice

One file per problem, written from scratch, with its own tests. Copy `_template.mjs` to start.

```bash
cp practice/js/_template.mjs practice/js/debounce.mjs
npm run practice                   # run every practice test
node --test practice/js/debounce.mjs
```

Rules: no AI and no autocomplete while writing. Write edge-case tests **before** checking a reference.

## Checklist (bank section 2)

| Day | Problem | File |
| --- | --- | --- |
| 1 | debounce, throttle | |
| 1 | memoize, curry | |
| 2 | Function.prototype.bind with partial args | |
| 2 | Map polyfill | |
| 2 | getElementsByClassName | |
| 2 | Event emitter: subscribe, unsubscribe, emit, once | |
| 3 | Promise.all, allSettled, race, any | |
| 3 | Promise concurrency limit | |
| 3 | Task runner: limited concurrency, ordered results | |
| 3 | setAllTimeout / clearAllTimeout | |
| 4 | Array.prototype.flat (n levels, on prototype) | |
| 4 | Flatten with top-level priority | |
| 4 | Array.prototype.reduce | |
| 4 | Deep clone, JSON.stringify subset | |
| 4 | Remove circular references | |
| 4 | Count comments in a nested reply tree | |
| 5 | Rate limiter: fixed window, sliding window, token bucket, leaky bucket | |
| 5 | Request cache with in-flight dedupe | |
| 5 | Undo/redo command history | |
| 5 | Set whose iterators see a snapshot | |
| 5 | Key-value map with rolling 5-minute call-rate metrics | |
