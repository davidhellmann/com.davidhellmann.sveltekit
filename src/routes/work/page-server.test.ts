import { beforeEach, describe, expect, it, vi } from "vitest";

const cmsMocks = vi.hoisted(() => ({
  getWorkArchivePage: vi.fn()
}));

vi.mock("#lib/graphql/cms-content.js", () => cmsMocks);

import { load } from "./+page.server";

describe("work page server load", () => {
  beforeEach(() => {
    cmsMocks.getWorkArchivePage.mockResolvedValue({ workEntry: undefined, workEntries: [] });
  });

  it("uses a positive Craft-compatible collection limit", async () => {
    const setHeaders = vi.fn();
    await load({ locals: {}, setHeaders } as never);

    expect(cmsMocks.getWorkArchivePage).toHaveBeenCalledWith(100, undefined);
    expect(setHeaders).toHaveBeenCalledWith({
      "Cache-Control": "public, max-age=60, stale-while-revalidate=600"
    });
  });

  it("passes Craft preview tokens through to the CMS query", async () => {
    const preview = { token: "t0k3n", xCraftLivePreview: "abc" };
    await load({ locals: { preview }, setHeaders: vi.fn() } as never);

    expect(cmsMocks.getWorkArchivePage).toHaveBeenCalledWith(100, preview);
  });
});
