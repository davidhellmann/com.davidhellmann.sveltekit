export const PUBLIC_PAGE_CACHE_CONTROL = "public, max-age=60, stale-while-revalidate=600";
export const PUBLIC_FEED_CACHE_CONTROL = "public, max-age=300, stale-while-revalidate=3600";

export function setPublicCache(
  setHeaders: (headers: Record<string, string>) => void,
  cacheControl = PUBLIC_PAGE_CACHE_CONTROL
): void {
  setHeaders({ "Cache-Control": cacheControl });
}

export const PUBLIC_FEED_CACHE_HEADERS = {
  "Cache-Control": PUBLIC_FEED_CACHE_CONTROL
} as const;
