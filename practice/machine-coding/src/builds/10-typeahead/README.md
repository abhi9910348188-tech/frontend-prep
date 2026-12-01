# Accessible typeahead

Day 10 · asked at Databricks

## Requirements

- Combobox input with a suggestion list from `searchCountries` (debounced, abortable).
- Keyboard: ↓/↑ move the active option, Enter selects, Escape closes, Tab leaves.
- Cache results per query with a 30 s expiry. Retry failed requests up to 2 times with backoff (`failRate: 0.3` to test).
- Highlight the matching part of each option.

## Interviewers check

- [ ] ARIA: `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`, options with `role="option"` and `aria-selected`.
- [ ] Out-of-order responses never show stale results.
- [ ] Mouse and keyboard can be mixed.

## Follow-ups

- Multi-select with chips.
- Recent searches when the input is empty.

## My notes

- Time taken:
- What I'd do differently:
