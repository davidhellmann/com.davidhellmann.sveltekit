import { describe, expect, it } from "vitest";
import type { ProjectCardEntry } from "#lib/types/content.js";
import { countFrames } from "./showcases.js";
import { toProjects } from "./projects.js";
import { showcases } from "./showcases.js";

const entry = (overrides: Record<string, unknown> = {}) =>
  ({
    slug: "fieldbook",
    title: "Fieldbook",
    label: "Public beta",
    descriptionPlain: "Find your photos. ",
    image: [{ url: "https://example.com/a.jpg", width: 10, height: 10 }],
    hyperLink: [{ linkUrl: "https://getfieldbook.app" }],
    ...overrides
  }) as unknown as ProjectCardEntry;

describe("toProjects", () => {
  it("takes texts and order from Craft and the look from the showcase", () => {
    const projects = toProjects([entry({ slug: "sunny16" }), entry()]);

    expect(projects.map(({ slug }) => slug)).toEqual(["sunny16", "fieldbook"]);
    expect(projects[1]).toMatchObject({ text: "Find your photos.", url: "https://getfieldbook.app" });
    expect(projects[1]?.tiles).toBe(showcases.find(({ slug }) => slug === "fieldbook")?.tiles);
  });

  it("shows the picture from Craft for a project without a showcase", () => {
    const [project] = toProjects([entry({ slug: "brand-new" })]);

    expect(project?.tiles).toBeUndefined();
    expect(project?.image?.url).toBe("https://example.com/a.jpg");
  });

  it("leaves out entries without a link or any picture", () => {
    const projects = toProjects([entry({ hyperLink: [] }), entry({ slug: "brand-new", image: [] }), entry()]);

    expect(projects).toHaveLength(1);
  });

  it("falls back to the built-in showcases", () => {
    expect(toProjects([])).toEqual(showcases);
  });
});

describe("countFrames", () => {
  it("finds the pictures to leaf through, however deep they lie", () => {
    const wide = [0, 0, 1, 1] as const;
    expect(countFrames()).toBe(1);
    expect(countFrames([{ wide, picture: "david" }])).toBe(1);
    expect(countFrames([{ wide, frame: "phone", inside: [{ wide, picture: ["david", "david-glasses"] }] }])).toBe(2);
  });
});
