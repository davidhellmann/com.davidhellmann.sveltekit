export const PUBLIC_PAGE_CACHE_CONTROL = "public, max-age=60, stale-while-revalidate=600";
export const PUBLIC_FEED_CACHE_CONTROL = "public, max-age=300, stale-while-revalidate=3600";

export const PUBLIC_FEED_CACHE_HEADERS = {
  "Cache-Control": PUBLIC_FEED_CACHE_CONTROL
} as const;
