import { describe, expect, it, vi } from "vitest";
import { load } from "./+page.server";

const getProjectsPage = vi.hoisted(() => vi.fn());
vi.mock("#lib/graphql/cms-content.js", () => ({ getProjectsPage }));

describe("projects page server load", () => {
  it("passes preview tokens on and returns publicly cached projects", async () => {
    getProjectsPage.mockResolvedValue({
      projectsEntry: { customTitle: "Do your$own thing." },
      projectEntries: [
        {
          slug: "fieldbook",
          title: "Fieldbook",
          device: "tablet",
          image: [{ url: "https://example.com/a.jpg" }],
          hyperLink: [{ linkUrl: "https://getfieldbook.app" }]
        }
      ]
    });
    const setHeaders = vi.fn();
    const preview = { token: "preview" };

    const data = await load({ locals: { preview }, setHeaders } as never);

    expect(getProjectsPage).toHaveBeenCalledWith(preview);
    expect(data).toMatchObject({
      projectsEntry: { customTitle: "Do your$own thing." },
      projects: [{ slug: "fieldbook", device: "tablet" }]
    });
    expect(setHeaders).toHaveBeenCalledWith({
      "Cache-Control": "public, max-age=60, stale-while-revalidate=600"
    });
  });
});
