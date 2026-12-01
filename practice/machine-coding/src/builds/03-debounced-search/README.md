# Debounced search + AbortController

Day 3 · asked at MakeMyTrip

## Requirements

- Text input that searches countries with `searchCountries(query, { signal })` from `lib/mock-api`.
- Debounce typing by 300 ms.
- Cancel the previous request with AbortController when a new one starts.
- Show loading, results, "No results" and error states. Highlight the matched text.

## Interviewers check

- [ ] Type `in` then quickly `ind`: results must always match the CURRENT input (the API returns out of order on purpose).
- [ ] Clearing the input clears results and cancels any request.
- [ ] Aborted requests never show an error.

## Follow-ups

- Cache results per query.
- Explain cancellation vs ignoring stale responses.

## My notes

- Time taken:
- What I'd do differently:
