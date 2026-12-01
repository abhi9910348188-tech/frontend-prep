import { describe, expect, it } from "vitest";
import { createChatServer, fetchPosts, isAbortError, searchCountries, streamReply } from "./mock-api";

const fast = { latency: [1, 5] as [number, number] };

describe("mock api", () => {
  it("searchCountries filters case-insensitively and caps at 10", async () => {
    expect(await searchCountries("ind", fast)).toEqual(["India", "Indonesia"]);
    expect((await searchCountries("a", fast)).length).toBe(10);
    expect(await searchCountries("   ", fast)).toEqual([]);
  });

  it("requests reject with an AbortError when aborted", async () => {
    const c = new AbortController();
    const p = searchCountries("in", { signal: c.signal, latency: [50, 60] });
    c.abort();
    await expect(p).rejects.toSatisfy(isAbortError);
  });

  it("failRate 1 always fails", async () => {
    await expect(searchCountries("in", { ...fast, failRate: 1 })).rejects.toThrow(/Server error/);
  });

  it("fetchPosts pages through 200 posts", async () => {
    const first = await fetchPosts(1, 20, fast);
    expect(first.items).toHaveLength(20);
    expect(first.nextPage).toBe(2);
    const last = await fetchPosts(10, 20, fast);
    expect(last.items.at(-1)?.id).toBe(200);
    expect(last.nextPage).toBeNull();
  });

  it("streamReply streams characters and stops on abort", async () => {
    const c = new AbortController();
    let text = "";
    await expect(
      (async () => {
        for await (const ch of streamReply("hello", c.signal)) {
          text += ch;
          if (text.length === 5) c.abort();
        }
      })(),
    ).rejects.toSatisfy(isAbortError);
    expect(text).toHaveLength(5);
  });

  it("chat server send succeeds or fails per failRate", async () => {
    await expect(createChatServer({ failRate: 0 }).send("hi")).resolves.toMatchObject({ author: "You", text: "hi" });
    await expect(createChatServer({ failRate: 1 }).send("hi")).rejects.toThrow(/Failed to send/);
  });
});
