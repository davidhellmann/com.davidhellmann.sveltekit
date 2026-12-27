import { PUBLIC_FEED_CACHE_HEADERS } from "./cache-headers.js";

export const textResponse = (body: string, type = "text/plain; charset=utf-8"): Response =>
  new Response(body, { headers: { "Content-Type": type, ...PUBLIC_FEED_CACHE_HEADERS } });
