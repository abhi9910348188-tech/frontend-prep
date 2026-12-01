/**
 * Event emitter / pub-sub — Day 2 · asked at Discord, Rippling, Snowflake
 *
 * class EventEmitter
 *   on(event, listener)    → returns an unsubscribe function
 *   off(event, listener)   → removes one registration of that listener
 *   once(event, listener)  → listener runs at most once; returns an unsubscribe function
 *   emit(event, ...args)   → calls listeners in the order added; returns true if any ran
 *   listenerCount(event)
 *
 * Edge cases interviewers check: removing a listener while emitting must not skip the
 * others; the same function added twice runs twice; off() for a once() listener works.
 */
export class EventEmitter {
  on(event, listener) { throw new Error("Not implemented"); }
  off(event, listener) { throw new Error("Not implemented"); }
  once(event, listener) { throw new Error("Not implemented"); }
  emit(event, ...args) { throw new Error("Not implemented"); }
  listenerCount(event) { throw new Error("Not implemented"); }
}
