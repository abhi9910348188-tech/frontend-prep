# Discord-style chat

Day 11 · asked at Discord

## Requirements

- Connect with `createChatServer()` from `lib/mock-api` and `subscribe` on mount (unsubscribe on unmount).
- Composer sends with optimistic UI: message appears at once as "sending", then "sent" or "failed" with Retry.
- Edit and delete your own messages.
- Typing indicator ("Maya is typing…") and an online list from presence events.

## Interviewers check

- [ ] Shows a banner while disconnected; queued messages send after reconnect.
- [ ] Retrying doesn't duplicate a message.
- [ ] Messages from the same author within 5 minutes are grouped.

## Follow-ups

- Unread divider and jump-to-latest.
- Design question: how would this scale to 10k messages?

## My notes

- Time taken:
- What I'd do differently:
