import { describe, expect, it } from "vitest";
import { getPreviewTokens } from "./preview.js";

describe("getPreviewTokens", () => {
  it("returns undefined for public requests", () => {
    expect(getPreviewTokens(new URL("https://davidhellmann.com/blog/post"))).toBeUndefined();
  });

  it("ignores Craft preview markers without a token", () => {
    expect(getPreviewTokens(new URL("https://davidhellmann.com/blog/post?x-craft-live-preview=abc"))).toBeUndefined();
  });

  it("reads the Live Preview token and marker", () => {
    const url = new URL("https://davidhellmann.com/blog/post?x-craft-live-preview=abc&token=t0k3n");

    expect(getPreviewTokens(url)).toEqual({
      token: "t0k3n",
      xCraftPreview: undefined,
      xCraftLivePreview: "abc"
    });
  });

  it("reads the Preview button token and marker", () => {
    const url = new URL("https://davidhellmann.com/?x-craft-preview=xyz&token=t0k3n");

    expect(getPreviewTokens(url)).toEqual({
      token: "t0k3n",
      xCraftPreview: "xyz",
      xCraftLivePreview: undefined
    });
  });
});
