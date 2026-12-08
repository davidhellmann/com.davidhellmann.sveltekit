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
  });

  it("returns the entry without querying the archive", async () => {
    cmsMocks.getWorkProject.mockResolvedValue({ id: "b", title: "Project B" });

    await expect(run()).resolves.toEqual({ entry: { id: "b", title: "Project B" } });
    expect(cmsMocks.getWorkArchivePage).not.toHaveBeenCalled();
  });

  it("404s for unknown projects", async () => {
    cmsMocks.getWorkProject.mockResolvedValue(undefined);

    await expect(run("missing")).rejects.toMatchObject({ status: 404 });
  });
});
