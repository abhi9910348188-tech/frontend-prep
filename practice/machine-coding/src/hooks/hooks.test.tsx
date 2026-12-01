import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useDebounce } from "./useDebounce";
import { usePrevious } from "./usePrevious";
import { useLocalStorage } from "./useLocalStorage";
import { useFetch } from "./useFetch";

describe("useDebounce", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("returns the initial value, then updates only after the delay", () => {
    const { result, rerender } = renderHook(({ v }) => useDebounce(v, 300), { initialProps: { v: "a" } });
    expect(result.current).toBe("a");
    rerender({ v: "ab" });
    rerender({ v: "abc" });
    act(() => vi.advanceTimersByTime(299));
    expect(result.current).toBe("a");
    act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe("abc");
  });
});

describe("usePrevious", () => {
  it("returns the previous render's value", () => {
    const { result, rerender } = renderHook(({ v }) => usePrevious(v), { initialProps: { v: 1 } });
    expect(result.current).toBeUndefined();
    rerender({ v: 2 });
    expect(result.current).toBe(1);
    rerender({ v: 5 });
    expect(result.current).toBe(2);
  });
});

describe("useLocalStorage", () => {
  beforeEach(() => localStorage.clear());

  it("reads, writes and supports updater functions", () => {
    const { result } = renderHook(() => useLocalStorage("count", 0));
    expect(result.current[0]).toBe(0);
    act(() => result.current[1](5));
    act(() => result.current[1]((n) => n + 1));
    expect(result.current[0]).toBe(6);
    expect(JSON.parse(localStorage.getItem("count")!)).toBe(6);
  });

  it("restores a saved value and survives bad JSON", () => {
    localStorage.setItem("user", JSON.stringify({ name: "Ana" }));
    expect(renderHook(() => useLocalStorage("user", { name: "" })).result.current[0]).toEqual({ name: "Ana" });
    localStorage.setItem("broken", "{not json");
    expect(renderHook(() => useLocalStorage("broken", "fallback")).result.current[0]).toBe("fallback");
  });
});

describe("useFetch", () => {
  it("goes loading → success", async () => {
    const { result } = renderHook(() => useFetch(async () => "data", []));
    expect(result.current.status).toBe("loading");
    await waitFor(() => expect(result.current.status).toBe("success"));
    if (result.current.status === "success") expect(result.current.data).toBe("data");
  });

  it("reports errors", async () => {
    const { result } = renderHook(() => useFetch(async () => { throw new Error("nope"); }, []));
    await waitFor(() => expect(result.current.status).toBe("error"));
    if (result.current.status === "error") expect(result.current.error.message).toBe("nope");
  });

  it("aborts the old request when deps change, and on unmount", async () => {
    const signals: AbortSignal[] = [];
    const fetcher = (signal: AbortSignal) => { signals.push(signal); return new Promise<string>(() => {}); };
    const { rerender, unmount } = renderHook(({ id }) => useFetch(fetcher, [id]), { initialProps: { id: 1 } });
    rerender({ id: 2 });
    expect(signals[0].aborted).toBe(true);
    unmount();
    expect(signals.at(-1)!.aborted).toBe(true);
  });

  it("refetch runs the fetcher again", async () => {
    let n = 0;
    const { result } = renderHook(() => useFetch(async () => ++n, []));
    await waitFor(() => expect(result.current.status).toBe("success"));
    act(() => result.current.refetch());
    await waitFor(() => expect(result.current.status === "success" && result.current.data).toBe(2));
  });
});
