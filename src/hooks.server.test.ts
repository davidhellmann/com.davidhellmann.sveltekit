import { describe, expect, it } from "vitest";
import { preview, serverTiming, shouldPreloadAsset } from "./hooks.server";

describe("server asset preloads", () => {
  it.each([
    "/_app/immutable/assets/hinted-Geomanist-Ultra.hash.woff2",
    "/_app/immutable/assets/bitter-latin-wght-normal.hash.woff2"
  ])("preloads critical fonts: %s", (path) => {
    expect(shouldPreloadAsset("font", path)).toBe(true);
  });

  it.each([
    "/_app/immutable/assets/hinted-Geomanist-Medium.hash.woff2",
    "/_app/immutable/assets/poppins-latin-400-normal.hash.woff2",
    "/_app/immutable/assets/poppins-latin-500-normal.hash.woff2",
    "/_app/immutable/assets/poppins-latin-700-normal.hash.woff2",
    "/_app/immutable/assets/jetbrains-mono-latin-wght-normal.hash.woff2",
    "/_app/immutable/assets/poppins-latin-700-normal.hash.woff"
  ])("does not preload non-critical or legacy fonts: %s", (path) => {
    expect(shouldPreloadAsset("font", path)).toBe(false);
  });

  it("preloads CSS without preloading eager JS modulepreload links", () => {
    expect(shouldPreloadAsset("js", "/_app/app.js")).toBe(false);
    expect(shouldPreloadAsset("css", "/_app/app.css")).toBe(true);
  });

  it("attaches a Server-Timing header to handled responses", async () => {
    const response = await serverTiming({
      event: { url: new URL("https://davidhellmann.com/") } as never,
      resolve: async () => new Response("ok", { status: 200 })
    });

    expect(response.status).toBe(200);
    expect(response.headers.get("Server-Timing")).toContain("total;dur=");
  });
});

describe("preview hook", () => {
  const publicResponse = () =>
    new Response("ok", {
      status: 200,
      headers: { "Cache-Control": "public, max-age=60, stale-while-revalidate=600" }
    });

  it("leaves public requests and their cache headers untouched", async () => {
    const event = { url: new URL("https://davidhellmann.com/blog/post"), locals: {} } as {
      url: URL;
      locals: App.Locals;
    };
    const response = await preview({ event, resolve: async () => publicResponse() } as never);

    expect(event.locals.preview).toBeUndefined();
    expect(response.headers.get("Cache-Control")).toBe("public, max-age=60, stale-while-revalidate=600");
    expect(response.headers.get("X-Robots-Tag")).toBeNull();
  });

  it("exposes preview tokens to loaders and makes the response private", async () => {
    const event = {
      url: new URL("https://davidhellmann.com/blog/post?x-craft-live-preview=abc&token=t0k3n"),
      locals: {}
    } as { url: URL; locals: App.Locals };
    const response = await preview({ event, resolve: async () => publicResponse() } as never);

    expect(event.locals.preview).toEqual({ token: "t0k3n", xCraftPreview: undefined, xCraftLivePreview: "abc" });
    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toBe("private, no-store");
    expect(response.headers.get("X-Robots-Tag")).toBe("noindex, nofollow");
  });
});
