# Config-driven data table + portal modal

Day 7 · asked at Snowflake

## Requirements

- A reusable `<DataTable columns={...} rows={...} />` driven by a column config (key, header, width, sortable, render).
- Load `fetchUsers()` from `lib/mock-api`; show loading, empty and error (with Retry) states.
- Click a header to sort asc → desc → none. Pagination with page size 10/25/50.
- Clicking a row opens a details modal rendered with `createPortal` into `document.body`.

## Interviewers check

- [ ] Modal: focus moves into it, Tab is trapped, Escape and backdrop click close it, focus returns to the row.
- [ ] Sorting is stable and works for numbers, strings and dates.
- [ ] The table component knows nothing about users (generic over row type).

## Follow-ups

- Column filters and a global search.
- Virtualize rows for 10,000 items.

## My notes

- Time taken:
- What I'd do differently:
