import { describe, expect, it } from "vitest";
import { serverTiming, shouldPreloadAsset } from "./hooks.server";

describe("server asset preloads", () => {
  it.each([
    "/_app/immutable/assets/londrina-solid-latin-900-normal.hash.woff2",
    "/_app/immutable/assets/figtree-latin-wght-normal.hash.woff2",
    "/_app/immutable/assets/dela-gothic-one-jp-subset.hash.woff2"
  ])("preloads critical fonts: %s", (path) => {
    expect(shouldPreloadAsset("font", path)).toBe(true);
  });

  it.each([
    "/_app/immutable/assets/hinted-Geomanist-Medium.hash.woff2",
    "/_app/immutable/assets/hinted-Geomanist-Ultra.hash.woff2",
    "/_app/immutable/assets/figtree-latin-wght-italic.hash.woff2",
    "/_app/immutable/assets/kalam-latin-400-normal.hash.woff2",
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
