import { describe, expect, it, vi } from "vitest";
import { showcases } from "#lib/data/showcases.js";
import { getProjectsPage, getSectionCounts } from "#lib/graphql/cms-content.js";
import { getRecentSince, loadCounts } from "./load-counts.js";

vi.mock("#lib/graphql/cms-content.js", () => ({
  getSectionCounts: vi.fn(),
  getProjectsPage: vi.fn(async () => ({ projectEntries: [] }))
}));

const counts = { work: 13, workNew: 0, projectsNew: 1, blog: 208, blogNew: 2, photos: 214, photosNew: 0 };

describe("loadCounts", () => {
  it("asks for the last 30 days, as a whole day", () => {
    expect(getRecentSince(new Date("2026-12-28T10:15:00Z"))).toBe(">= 2026-11-28");
  });

  it("sorts the numbers by page", async () => {
    vi.mocked(getSectionCounts).mockResolvedValue(counts);
    expect(await loadCounts()).toMatchObject({ "/blog": { total: 208, recent: 2 }, "/work": { total: 13, recent: 0 } });
  });

  it("counts the projects the page shows, not unfinished entries", async () => {
    vi.mocked(getSectionCounts).mockResolvedValue(counts);
    vi.mocked(getProjectsPage).mockResolvedValue({ projectsEntry: undefined, projectEntries: [] });
    expect((await loadCounts())["/projects"]).toEqual({ total: showcases.length, recent: 0 });
  });

  it("goes on without numbers when the CMS is slow or broken", async () => {
    vi.mocked(getSectionCounts).mockReturnValue(new Promise(() => {}));
    expect(await loadCounts()).toEqual({});

    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.mocked(getSectionCounts).mockRejectedValue(new Error("down"));
    expect(await loadCounts()).toEqual({});
  });
});
