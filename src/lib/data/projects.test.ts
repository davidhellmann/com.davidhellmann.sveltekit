import { describe, expect, it } from "vitest";
import type { ProjectCardEntry } from "#lib/types/content.js";
import { toProjects } from "./projects.js";

const entry = (overrides: Record<string, unknown> = {}) =>
  ({
    slug: "fieldbook",
    title: "Fieldbook",
    label: "Public beta",
    descriptionPlain: "Find your photos. ",
    device: "tablet",
    image: [{ url: "https://example.com/a.jpg", width: 10, height: 10 }],
    hyperLink: [{ linkUrl: "https://getfieldbook.app" }],
    ...overrides
  }) as unknown as ProjectCardEntry;

describe("toProjects", () => {
  it("maps entries and keeps their order", () => {
    const projects = toProjects([entry(), entry({ slug: "sunny16", device: "phone" })]);

    expect(projects.map(({ slug, device }) => [slug, device])).toEqual([
      ["fieldbook", "tablet"],
      ["sunny16", "phone"]
    ]);
    expect(projects[0]).toMatchObject({ text: "Find your photos.", url: "https://getfieldbook.app" });
  });

  it("leaves out entries without a link or image and falls back to a screen", () => {
    const projects = toProjects([entry({ hyperLink: [] }), entry({ image: [] }), entry({ device: undefined })]);

    expect(projects).toHaveLength(1);
    expect(projects[0]?.device).toBe("screen");
  });
});
