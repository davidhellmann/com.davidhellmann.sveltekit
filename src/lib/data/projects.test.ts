import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { isPicture } from "#lib/content/pictures.js";
import type { ProjectCardEntry } from "#lib/types/content.js";
import { deck } from "./deck.js";
import { toProjects } from "./projects.js";
import { countFrames, showcases } from "./showcases.js";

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

/* The look of a project lies in several places. Whoever adds one learns here what is still missing. */
describe("the look of the projects", () => {
  const tokens = readFileSync("src/styles/tokens.css", "utf8");
  const hasToken = (name = "") => tokens.includes(`${name}:`);

  it.each(showcases)("$slug has an icon, a fill and lights that exist", ({ slug, fill, ground, tiles }) => {
    expect(isPicture(`icon-${slug}`) || existsSync(`src/assets/icons/icon-${slug}.svg`)).toBe(true);
    expect(hasToken(fill)).toBe(true);
    expect(!ground || hasToken(ground)).toBe(true);
    expect(tiles.filter(({ glow }) => glow && !hasToken(glow))).toEqual([]);
  });

  it("shows every project on Home, and none that /projects does not know", () => {
    expect(deck.map(({ slug }) => slug).toSorted()).toEqual(showcases.map(({ slug }) => slug).toSorted());
    expect(deck.filter(({ glow }) => glow && !hasToken(glow))).toEqual([]);
  });

  it("has one view for the small tile of every card", () => {
    for (const { views } of deck) expect(views.filter(({ isTile }) => isTile)).toHaveLength(1);
  });
});

describe("countFrames", () => {
  it("finds the pictures to leaf through, however deep they lie", () => {
    const wide = [0, 0, 1, 1] as const;
    expect(countFrames()).toBe(1);
    expect(countFrames([{ wide, picture: "david" }])).toBe(1);
    expect(countFrames([{ wide, frame: "phone", inside: [{ wide, picture: ["david", "david"] }] }])).toBe(2);
  });
});
