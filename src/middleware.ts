import { defineMiddleware, sequence } from "astro:middleware";
import { formatServerTimingHeader, runWithRequestTiming } from "#lib/graphql/timing.server.js";
import { PUBLIC_PAGE_CACHE_CONTROL } from "#lib/server/cache-headers.js";
import { getPreviewTokens, PREVIEW_CACHE_CONTROL } from "#lib/server/preview.js";

const serverTiming = defineMiddleware(async (_, next) => {
  const start = performance.now();
  const { result: response, timing } = await runWithRequestTiming(() => next());
  response.headers.append("Server-Timing", formatServerTimingHeader(timing, performance.now() - start));
  return response;
});

const caching = defineMiddleware(async ({ locals, url }, next) => {
  locals.preview = getPreviewTokens(url);
  const response = await next();

  if (response.headers.get("Content-Type") === "text/html") {
    response.headers.set("Content-Type", "text/html; charset=utf-8");
  }

  if (locals.preview) {
    // Draft content must never land in a shared cache or a search index.
    response.headers.set("Cache-Control", PREVIEW_CACHE_CONTROL);
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  } else if (response.ok && !response.headers.has("Cache-Control")) {
    response.headers.set("Cache-Control", PUBLIC_PAGE_CACHE_CONTROL);
  }

  return response;
});

export const onRequest = sequence(serverTiming, caching);
