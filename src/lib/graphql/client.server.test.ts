import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { graphql } from "./tada.js";

import {
  clearCmsCache,
  CmsBusyError,
  executeCmsQuery,
  FRESH_TTL_MS,
  MAX_EMPTY_ENTRIES,
  PATIENCE_MS,
  SHORT_PATIENCE_MS,
  STALE_TTL_MS,
  stripNulls
} from "./client.server.js";

vi.stubEnv("GQL_API_URL", "https://cms.example.test/api");
vi.stubEnv("GQL_API_TOKEN", "secret-test-token");

const SampleFragment = graphql(`
  fragment SampleFields on Query {
    entryCount(limit: $limit)
  }
`);

const SampleQuery = graphql(
  `
    query SampleTest($limit: Int) {
      ...SampleFields
    }
  `,
  [SampleFragment]
);

function mockFetchJson(payload: unknown) {
  return vi.fn().mockResolvedValue({
    ok: true,
    status: 200,
    statusText: "OK",
    json: async () => payload
  });
}

describe("CMS GraphQL client & SWR cache", () => {
  beforeEach(() => {
    clearCmsCache();
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-03T10:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("strips nested null values to undefined while preserving primitives and arrays", () => {
    const input = {
      title: "Post",
      subtitle: null,
      items: [{ name: "One", note: null }, null],
      count: 0,
      active: false
    };

    const output = stripNulls(input);
    expect(output).toEqual({
      title: "Post",
      items: [{ name: "One" }, undefined],
      count: 0,
      active: false
    });
    expect("subtitle" in output).toBe(false);
  });

  it("serves fresh cached responses without issuing a second fetch", async () => {
    const fetchMock = mockFetchJson({ data: { entryCount: 42 } });
    vi.stubGlobal("fetch", fetchMock);

    const first = await executeCmsQuery(SampleQuery, { limit: 10 });
    const second = await executeCmsQuery(SampleQuery, { limit: 10 });

    expect(first.entryCount).toBe(42);
    expect(second.entryCount).toBe(42);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const sentBody = JSON.parse(fetchMock.mock.calls[0][1].body as string);
    expect(sentBody.query).not.toContain("@_unmask");
  });

  it("deduplicates concurrent in-flight identical requests", async () => {
    let resolveFetch!: (value: unknown) => void;
    const fetchMock = vi.fn(
      () =>
        new Promise((resolve) => {
          resolveFetch = resolve;
        })
    );
    vi.stubGlobal("fetch", fetchMock);

    const p1 = executeCmsQuery(SampleQuery, { limit: 5 });
    const p2 = executeCmsQuery(SampleQuery, { limit: 5 });

    expect(fetchMock).toHaveBeenCalledTimes(1);

    resolveFetch({
      ok: true,
      status: 200,
      statusText: "OK",
      json: async () => ({ data: { entryCount: 5 } })
    });

    const [r1, r2] = await Promise.all([p1, p2]);
    expect(r1.entryCount).toBe(5);
    expect(r2.entryCount).toBe(5);
  });

  it("stops waiting for a slow CMS but keeps its answer for the next visit", async () => {
    let answer!: (value: unknown) => void;
    const fetchMock = vi.fn(() => new Promise((resolve) => (answer = resolve)));
    vi.stubGlobal("fetch", fetchMock);

    const visit = expect(executeCmsQuery(SampleQuery, { limit: 7 })).rejects.toBeInstanceOf(CmsBusyError);
    await vi.advanceTimersByTimeAsync(PATIENCE_MS);
    await visit;

    const nextVisit = executeCmsQuery(SampleQuery, { limit: 7 });
    answer({ ok: true, status: 200, statusText: "OK", json: async () => ({ data: { entryCount: 7 } }) });

    expect((await nextVisit).entryCount).toBe(7);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("shows an old answer when the CMS is down", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", mockFetchJson({ data: { entryCount: 3 } }));
    await executeCmsQuery(SampleQuery, { limit: 3 });

    vi.advanceTimersByTime(STALE_TTL_MS + 1);
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("down")));
    expect((await executeCmsQuery(SampleQuery, { limit: 3 })).entryCount).toBe(3);
  });

  it("hardly waits when there is a very old answer", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", mockFetchJson({ data: { entryCount: 3 } }));
    await executeCmsQuery(SampleQuery, { limit: 3 });

    vi.advanceTimersByTime(STALE_TTL_MS + 1);
    vi.stubGlobal(
      "fetch",
      vi.fn(() => new Promise(() => {}))
    );
    const visit = executeCmsQuery(SampleQuery, { limit: 3 });
    await vi.advanceTimersByTimeAsync(SHORT_PATIENCE_MS);
    expect((await visit).entryCount).toBe(3);
  });

  it("never lets answers without entries push out a real page", async () => {
    const fetchMock = mockFetchJson({ data: { entries: [{ title: "Real" }] } });
    vi.stubGlobal("fetch", fetchMock);
    await executeCmsQuery(SampleQuery, { limit: 0 });

    const emptyMock = mockFetchJson({ data: { entries: [] } });
    vi.stubGlobal("fetch", emptyMock);
    for (let limit = 1; limit <= 600; limit++) await executeCmsQuery(SampleQuery, { limit });
    expect(emptyMock).toHaveBeenCalledTimes(600);

    await executeCmsQuery(SampleQuery, { limit: 0 });
    await executeCmsQuery(SampleQuery, { limit: 600 });
    await executeCmsQuery(SampleQuery, { limit: 601 - MAX_EMPTY_ENTRIES });
    expect(emptyMock).toHaveBeenCalledTimes(600);
    await executeCmsQuery(SampleQuery, { limit: 1 });
    expect(emptyMock).toHaveBeenCalledTimes(601);
  });

  it("shares a running preview request, but never keeps its answer", async () => {
    const fetchMock = mockFetchJson({ data: { entryCount: 9 } });
    vi.stubGlobal("fetch", fetchMock);
    const load = (token: string) => executeCmsQuery(SampleQuery, { limit: 1 }, { token });

    await Promise.all([load("a"), load("a")]);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    await Promise.all([load("a"), load("b")]);
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it("bypasses cache when preview tokens are provided", async () => {
    const fetchMock = mockFetchJson({ data: { entryCount: 99 } });
    vi.stubGlobal("fetch", fetchMock);

    await executeCmsQuery(SampleQuery, { limit: 1 });
    await executeCmsQuery(SampleQuery, { limit: 1 }, { token: "preview-123", xCraftPreview: "abc" });

    expect(fetchMock).toHaveBeenCalledTimes(2);
    const secondCallUrl = fetchMock.mock.calls[1][0];
    const secondCallHeaders = fetchMock.mock.calls[1][1].headers;
    expect(secondCallUrl).toBe("https://cms.example.test/api?token=preview-123");
    expect(secondCallHeaders["x-craft-preview"]).toBe("abc");
  });

  it("serves stale data immediately during SWR window and revalidates in the background", async () => {
    let count = 1;
    const fetchMock = vi.fn(async () => ({
      ok: true,
      status: 200,
      statusText: "OK",
      json: async () => ({ data: { entryCount: count++ } })
    }));
    vi.stubGlobal("fetch", fetchMock);

    const initial = await executeCmsQuery(SampleQuery, { limit: 3 });
    expect(initial.entryCount).toBe(1);

    vi.advanceTimersByTime(FRESH_TTL_MS + 1000);

    const stale = await executeCmsQuery(SampleQuery, { limit: 3 });
    expect(stale.entryCount).toBe(1);

    // Allow background promise microtasks to flush
    await Promise.resolve();
    await Promise.resolve();

    expect(fetchMock).toHaveBeenCalledTimes(2);

    const refreshed = await executeCmsQuery(SampleQuery, { limit: 3 });
    expect(refreshed.entryCount).toBe(2);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
