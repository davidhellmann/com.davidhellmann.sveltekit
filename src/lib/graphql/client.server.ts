import { print } from "@0no-co/graphql.web";
import type { TadaDocumentNode } from "gql.tada";

import { recordGqlTiming } from "./timing.server.js";

export type PreviewTokens = {
  token?: string;
  xCraftPreview?: string;
  xCraftLivePreview?: string;
};

export type NullToUndefined<T> = T extends null
  ? undefined
  : T extends (infer U)[]
    ? NullToUndefined<U>[]
    : T extends readonly (infer U)[]
      ? readonly NullToUndefined<U>[]
      : T extends Record<string, unknown>
        ? { [K in keyof T]: NullToUndefined<T[K]> }
        : T;

type CacheEntry = {
  data: unknown;
  fetchedAt: number;
};

/** Up to this age an answer counts as new. */
export const FRESH_TTL_MS = 60_000;
/** Up to this age it is shown at once, and a new one is fetched in the background. */
export const STALE_TTL_MS = 86_400_000;
export const MAX_CACHE_ENTRIES = 500;
/** Answers without entries have their own, smaller place, so invented addresses never push out real pages. */
export const MAX_EMPTY_ENTRIES = 100;
/** How long a page waits for the CMS. */
export const PATIENCE_MS = 25_000;
/** The same when there is a very old answer to fall back on. */
export const SHORT_PATIENCE_MS = 1_500;
/** How long the request itself may take. Craft makes missing picture sizes while it answers, that can take minutes. */
const REQUEST_TIMEOUT_MS = 180_000;

/** The CMS still works on its answer. It lands in the cache, so a later visit gets it. */
export class CmsBusyError extends Error {
  override name = "CmsBusyError";
}

const cache = new Map<string, CacheEntry>();
const emptyCache = new Map<string, CacheEntry>();
const inflight = new Map<string, Promise<unknown>>();
const printedDocs = new WeakMap<object, string>();

export function stripNulls<T>(value: T): NullToUndefined<T> {
  if (value === null || value === undefined) {
    return undefined as NullToUndefined<T>;
  }

  if (Array.isArray(value)) {
    return value.map((item) => stripNulls(item)) as NullToUndefined<T>;
  }

  if (typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, entry] of Object.entries(value)) {
      const normalized = stripNulls(entry);
      if (normalized !== undefined) {
        out[key] = normalized;
      }
    }
    return out as NullToUndefined<T>;
  }

  return value as NullToUndefined<T>;
}

function stableStringify(value: unknown): string {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value) ?? "undefined";
  }

  if (Array.isArray(value)) {
    return `[${value.map((item) => stableStringify(item)).join(",")}]`;
  }

  const keys = Object.keys(value as Record<string, unknown>).sort();
  return `{${keys
    .filter((k) => (value as Record<string, unknown>)[k] !== undefined)
    .map((k) => `${JSON.stringify(k)}:${stableStringify((value as Record<string, unknown>)[k])}`)
    .join(",")}}`;
}

function printDocument<Result, Variables>(document: TadaDocumentNode<Result, Variables>): string {
  const cached = printedDocs.get(document as object);
  if (cached) return cached;

  const printed = print(document);
  printedDocs.set(document as object, printed);
  return printed;
}

function hasPreviewTokens(tokens?: PreviewTokens): boolean {
  return Boolean(tokens?.token || tokens?.xCraftPreview || tokens?.xCraftLivePreview);
}

const isWithoutEntries = (data: unknown): boolean => {
  const { entries } = (data ?? {}) as { entries?: unknown };
  return Array.isArray(entries) && entries.length === 0;
};

/** Puts an answer at the end of the line. The one that waited longest without a visit makes room. */
function keep(key: string, entry: CacheEntry): void {
  cache.delete(key);
  emptyCache.delete(key);

  const [place, limit] = isWithoutEntries(entry.data) ? [emptyCache, MAX_EMPTY_ENTRIES] : [cache, MAX_CACHE_ENTRIES];
  place.set(key, entry);
  const [oldest] = place.keys();
  if (place.size > limit && oldest !== undefined) place.delete(oldest);
}

export function clearCmsCache(): void {
  cache.clear();
  emptyCache.clear();
  inflight.clear();
}

async function fetchFromCms<Result>(
  query: string,
  variables: Record<string, unknown> | undefined,
  tokens?: PreviewTokens
): Promise<NullToUndefined<Result>> {
  // Read per request: the build runs without the CMS variables.
  const { GQL_API_URL: baseUrl = "", GQL_API_TOKEN = "" } = process.env;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${GQL_API_TOKEN}`
  };

  let apiUrl = baseUrl;
  if (tokens?.token) {
    if (tokens.xCraftPreview) headers["x-craft-preview"] = tokens.xCraftPreview;
    if (tokens.xCraftLivePreview) headers["x-craft-live-preview"] = tokens.xCraftLivePreview;
    apiUrl = `${baseUrl}?token=${encodeURIComponent(tokens.token)}`;
  }

  const response = await fetch(apiUrl, {
    method: "POST",
    headers,
    body: JSON.stringify({ query, variables: variables ?? {} }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  });

  if (!response.ok) {
    throw new Error(`CMS GraphQL HTTP ${response.status} ${response.statusText}`);
  }

  const payload = (await response.json()) as {
    data?: Result;
    errors?: { message?: string }[];
  };

  if (payload.errors?.length) {
    const messages = payload.errors.map((e) => e.message ?? "Unknown GraphQL error").join("; ");
    throw new Error(`CMS GraphQL error: ${messages}`);
  }

  if (payload.data === undefined) {
    throw new Error("CMS GraphQL response missing data");
  }

  return stripNulls(payload.data);
}

function startFetch<Result>(
  cacheKey: string,
  query: string,
  variables: Record<string, unknown> | undefined,
  tokens?: PreviewTokens
): Promise<NullToUndefined<Result>> {
  const existing = inflight.get(cacheKey) as Promise<NullToUndefined<Result>> | undefined;
  if (existing) return existing;

  const promise = fetchFromCms<Result>(query, variables, tokens)
    .then((data) => {
      // Drafts are only shared while their request runs, never kept.
      if (!tokens) keep(cacheKey, { data, fetchedAt: Date.now() });
      return data;
    })
    .finally(() => {
      inflight.delete(cacheKey);
    });

  inflight.set(cacheKey, promise);
  return promise;
}

/** Gives up on waiting, not on the request. */
async function withPatience<T>(request: Promise<T>, patienceMs = PATIENCE_MS): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const patience = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new CmsBusyError("The CMS needs longer than a page can wait")), patienceMs);
  });

  try {
    return await Promise.race([request, patience]);
  } finally {
    clearTimeout(timer);
  }
}

export async function executeCmsQuery<Result, Variables extends Record<string, unknown> | undefined>(
  document: TadaDocumentNode<Result, Variables>,
  ...args: Variables extends undefined
    ? [variables?: Variables, tokens?: PreviewTokens]
    : [variables: Variables, tokens?: PreviewTokens]
): Promise<NullToUndefined<Result>> {
  const [variables, tokens] = args;
  const query = printDocument(document);
  const cacheKey = `${query}::${stableStringify(variables ?? {})}`;

  if (hasPreviewTokens(tokens)) {
    const start = performance.now();
    try {
      // A page that reloads while Craft still works on it joins the request that is already running.
      const previewKey = `${stableStringify(tokens)}::${cacheKey}`;
      return await withPatience(startFetch<Result>(previewKey, query, variables, tokens));
    } finally {
      recordGqlTiming(performance.now() - start, "miss");
    }
  }

  const now = Date.now();
  const cached = cache.get(cacheKey) ?? emptyCache.get(cacheKey);

  if (cached) {
    const age = now - cached.fetchedAt;
    if (age <= FRESH_TTL_MS) {
      keep(cacheKey, cached);
      recordGqlTiming(0, "hit");
      return cached.data as NullToUndefined<Result>;
    }

    if (age <= STALE_TTL_MS) {
      recordGqlTiming(0, "stale");
      startFetch<Result>(cacheKey, query, variables).catch((err) => {
        console.error("Background CMS cache revalidation failed:", err);
      });
      return cached.data as NullToUndefined<Result>;
    }
  }

  const start = performance.now();
  try {
    const request = startFetch<Result>(cacheKey, query, variables);
    return await withPatience(request, cached ? SHORT_PATIENCE_MS : PATIENCE_MS);
  } catch (error) {
    if (!cached) throw error;
    // An old answer is better than an error page.
    console.error("The CMS did not answer, an old answer is shown:", error);
    return cached.data as NullToUndefined<Result>;
  } finally {
    recordGqlTiming(performance.now() - start, "miss");
  }
}
