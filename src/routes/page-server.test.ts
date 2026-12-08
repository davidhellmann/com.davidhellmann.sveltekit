import { beforeEach, describe, expect, it, vi } from "vitest";

const cmsMocks = vi.hoisted(() => ({
  getHomePage: vi.fn()
}));

vi.mock("#lib/graphql/cms-content.js", () => cmsMocks);

import { load } from "./+page.server";

describe("home page server load", () => {
  beforeEach(() => {
    cmsMocks.getHomePage.mockResolvedValue({
      entry: undefined,
      blogEntries: [],
      workEntries: [],
      photoEntries: [],
      counts: { work: 12, blog: 48, photos: 9 }
    });
  });

  it("returns the cover entry, latest entries and chapter counts with a public cache", async () => {
    const setHeaders = vi.fn();
    const result = await load({ setHeaders } as never);

    expect(cmsMocks.getHomePage).toHaveBeenCalledOnce();
    expect(result).toMatchObject({ counts: { work: 12, blog: 48, photos: 9 } });
    expect(setHeaders).toHaveBeenCalledWith({
      "Cache-Control": "public, max-age=60, stale-while-revalidate=600"
    });
  });
});
