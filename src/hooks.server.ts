import { sequence, type Handle } from "@sveltejs/kit/hooks";
import { formatServerTimingHeader, runWithRequestTiming } from "#lib/graphql/timing.server.js";

const criticalFontPaths = [
  "londrina-solid-latin-900-normal",
  "figtree-latin-wght-normal",
  "dela-gothic-one-jp-subset"
] as const;

export const shouldPreloadAsset = (type: string, path: string) => {
  if (type === "font") {
    return path.endsWith(".woff2") && criticalFontPaths.some((fontPath) => path.includes(fontPath));
  }

  return type === "css";
};

export const serverTiming: Handle = async ({ event, resolve }) => {
  const start = performance.now();
  const { result: response, timing } = await runWithRequestTiming(() => resolve(event));
  const totalMs = performance.now() - start;

  const headers = new Headers(response.headers);
  const existing = headers.get("Server-Timing");
  const timingHeader = formatServerTimingHeader(timing, totalMs);
  headers.set("Server-Timing", existing ? `${existing}, ${timingHeader}` : timingHeader);

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
};

const preloadFonts: Handle = async ({ event, resolve }) => {
  return resolve(event, {
    preload: ({ type, path }) => shouldPreloadAsset(type, path)
  });
};

const redirectSitemap: Handle = async ({ event, resolve }) => {
  if (event.url.pathname === "/sitemap.xml") {
    return new Response(null, {
      status: 302,
      headers: {
        Location: "/sitemaps-1-sitemap.xml"
      }
    });
  }

  return resolve(event);
};

export const handle = sequence(serverTiming, preloadFonts, redirectSitemap);
