# Toast notifications

Day 2 · asked at OpenAI

## Requirements

- A `useToast()` hook (or context) with `toast.show(message, { type, duration })` callable from anywhere.
- Types: success, error, info. Toasts stack in a corner, newest on top.
- Each toast auto-dismisses after its duration (default 3 s) and has a close button.
- Hovering a toast pauses its timer.

## Interviewers check

- [ ] At most 5 visible; older ones are dropped.
- [ ] Screen readers announce new toasts (`role="status"` / `aria-live`).
- [ ] Timers are cleared when a toast is closed manually or the provider unmounts.
- [ ] Rendered with a portal so `overflow: hidden` parents don't clip them.

## Follow-ups

- Swipe or Escape to dismiss.
- Promise toasts: loading → success/error.

## My notes

- Time taken:
- What I'd do differently:
