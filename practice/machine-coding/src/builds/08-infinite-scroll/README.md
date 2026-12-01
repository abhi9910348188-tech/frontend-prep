# Load more → infinite scroll

Day 8 · asked at Rippling

## Requirements

- List posts from `fetchPosts(page)` (20 per page, 200 total).
- Step 1: a "Load more" button. Step 2: replace it with an IntersectionObserver sentinel that loads the next page automatically.
- Show a loading row while fetching and "You're all caught up" at the end.
- On error, show a Retry button in place of the loader.

## Interviewers check

- [ ] Never requests the same page twice (fast scrolling).
- [ ] Observer is disconnected on unmount.
- [ ] Keyboard users can still reach a Load more button.

## Follow-ups

- Virtualize the list.
- Restore scroll position after navigating away and back.

## My notes

- Time taken:
- What I'd do differently:
