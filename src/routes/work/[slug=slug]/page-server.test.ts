import { beforeEach, describe, expect, it, vi } from "vitest";

const cmsMocks = vi.hoisted(() => ({
  getWorkArchivePage: vi.fn(),
  getWorkProject: vi.fn()
}));

vi.mock("#lib/graphql/cms-content.js", () => cmsMocks);

import { load } from "./+page.server";

const run = (slug = "project-b") => load({ params: { slug }, setHeaders: vi.fn() } as never);

describe("work single page server load", () => {
  beforeEach(() => {
    cmsMocks.getWorkProject.mockReset();
    cmsMocks.getWorkArchivePage.mockReset();
    cmsMocks.getWorkArchivePage.mockResolvedValue({
      workEntry: undefined,
      workEntries: [{ id: "a" }, { id: "b" }, { id: "c" }]
    });
  });

  it("returns the entry with its plate number from the shared archive query", async () => {
    cmsMocks.getWorkProject.mockResolvedValue({ id: "b", title: "Project B" });

    const result = await run();

    expect(cmsMocks.getWorkArchivePage).toHaveBeenCalledWith(100);
    expect(result).toEqual({ entry: { id: "b", title: "Project B" }, plate: { number: 2, total: 3 } });
  });

  it("still renders when the archive query fails", async () => {
    cmsMocks.getWorkProject.mockResolvedValue({ id: "b" });
    cmsMocks.getWorkArchivePage.mockRejectedValue(new Error("CMS down"));

    await expect(run()).resolves.toEqual({ entry: { id: "b" }, plate: undefined });
  });

  it("404s for unknown projects", async () => {
    cmsMocks.getWorkProject.mockResolvedValue(undefined);

    await expect(run("missing")).rejects.toMatchObject({ status: 404 });
  });
});
