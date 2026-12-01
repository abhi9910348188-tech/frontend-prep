# Stopwatch

Day 1 · asked at MakeMyTrip

## Requirements

- Shows elapsed time as `mm:ss.cs` (minutes, seconds, hundredths).
- Start, Pause and Reset buttons. Start becomes Resume after a pause.
- Pausing and resuming keeps the elapsed time (no drift: compute from timestamps, don't add up intervals).
- Reset while running stops and clears.

## Interviewers check

- [ ] Time stays accurate if the tab is in the background for 30 s.
- [ ] No timers left running after the component unmounts.
- [ ] Buttons are disabled when they do nothing (Pause while paused).

## Follow-ups

- Add laps with best/worst lap highlighted.
- Why is `setInterval(() => setTime(t => t + 10), 10)` inaccurate?

## My notes

- Time taken:
- What I'd do differently:
