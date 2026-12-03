import { PUBLIC_FEED_CACHE_HEADERS } from "#lib/server/cache-headers.js";

export function createRssXmlResponse(xml: string): Response {
  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      ...PUBLIC_FEED_CACHE_HEADERS
    }
  });
}

export function createRssRedirectResponse(): Response {
  return new Response(null, {
    status: 308,
    headers: {
      Location: "/rss.xml"
    }
  });
}
