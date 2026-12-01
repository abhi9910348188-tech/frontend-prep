# ChatGPT-style streaming chat

Day 8 · asked at OpenAI

## Requirements

- Message list + composer. Sending a prompt calls `streamReply(prompt, signal)` and renders the reply as it streams, one character at a time.
- A Stop button aborts the stream; the partial reply stays with a "stopped" label.
- Sending a NEW prompt while a reply is streaming aborts the old one first.
- Auto-scroll to the bottom unless the user has scrolled up.

## Interviewers check

- [ ] No state updates after unmount (abort on cleanup).
- [ ] Composer: Enter sends, Shift+Enter adds a newline, can't send empty.
- [ ] Regenerate the last reply.

## Follow-ups

- Show token count and a retry button on failure.
- How would you render markdown safely while streaming?

## My notes

- Time taken:
- What I'd do differently:
