import { AsyncLocalStorage } from "node:async_hooks";

export type RequestGqlTiming = {
  calls: number;
  totalGqlMs: number;
  cacheHits: number;
  cacheMisses: number;
  cacheStale: number;
};

const timingStorage = new AsyncLocalStorage<RequestGqlTiming>();

export function runWithRequestTiming<T>(fn: () => Promise<T>): Promise<{ result: T; timing: RequestGqlTiming }> {
  const store: RequestGqlTiming = {
    calls: 0,
    totalGqlMs: 0,
    cacheHits: 0,
    cacheMisses: 0,
    cacheStale: 0
  };

  return timingStorage.run(store, async () => {
    const result = await fn();
    return { result, timing: store };
  });
}

export function recordGqlTiming(durationMs: number, status: "hit" | "miss" | "stale"): void {
  const store = timingStorage.getStore();
  if (!store) return;

  store.calls += 1;
  store.totalGqlMs += durationMs;
  if (status === "hit") store.cacheHits += 1;
  else if (status === "stale") store.cacheStale += 1;
  else store.cacheMisses += 1;
}

export function formatServerTimingHeader(timing: RequestGqlTiming, totalMs: number): string {
  const parts = [`total;dur=${totalMs.toFixed(1)}`];

  if (timing.calls > 0) {
    parts.unshift(
      `gql;dur=${timing.totalGqlMs.toFixed(1)}`,
      `gql-calls;desc="${timing.calls}"`,
      `gql-cache;desc="hit=${timing.cacheHits},stale=${timing.cacheStale},miss=${timing.cacheMisses}"`
    );
  }

  return parts.join(", ");
}
