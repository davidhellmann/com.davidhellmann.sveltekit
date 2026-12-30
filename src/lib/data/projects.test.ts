import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { ProjectCardEntry } from "#lib/types/content.js";
import { deck, type DeckView } from "./deck.js";
import { toProjects } from "./projects.js";
import { countFrames, showcases, type Layer } from "./showcases.js";

const asset = (name: string) => ({ url: `https://example.com/${name}.jpg`, width: 10, height: 10 });

const screen = (name: string, project = "fieldbook") => ({
  ...asset(name),
  title: `${project}, ${name}`.replaceAll("-", " ")
});

const getNames = (layers: readonly Layer[] = []): string[] =>
  layers.flatMap(({ picture, inside }) => [...[picture ?? []].flat(), ...getNames(inside)]);

const getTiles = (slug: string) => showcases.find((item) => item.slug === slug)?.tiles ?? [];

const getPhones = (view: DeckView): readonly string[] => view.phones ?? [];

/** Every screen a project needs, for both pages. */
const getScreenNames = (slug: string) => [
  ...new Set(
    [
      ...getTiles(slug).flatMap(({ views = [] }) => views),
      ...deck.filter((card) => card.slug === slug).flatMap(({ views }) => views)
    ].flatMap((view) => [...getNames(view.layers), ...getPhones(view)])
  )
];

const entry = (overrides: Record<string, unknown> = {}) => {
  const slug = typeof overrides.slug === "string" ? overrides.slug : "fieldbook";
  return {
    slug,
    title: "Fieldbook",
    label: "Public beta",
    descriptionPlain: "Find your photos. ",
    image: [asset("a")],
    icon: [asset("icon")],
    screens: getScreenNames(slug).map((item) => screen(item, slug)),
    hyperLink: [{ linkUrl: "https://getfieldbook.app" }],
    ...overrides
  } as unknown as ProjectCardEntry;
};

describe("toProjects", () => {
  it("takes texts, pictures and order from Craft and the look from the showcase", () => {
    const projects = toProjects([entry({ slug: "sunny16" }), entry()]);

    expect(projects.map(({ slug }) => slug)).toEqual(["sunny16", "fieldbook"]);
    expect(projects[1]).toMatchObject({
      text: "Find your photos.",
      url: "https://getfieldbook.app",
      fill: "--fill-fieldbook",
      icon: asset("icon")
    });
    expect(projects[1]?.tiles?.[2]?.views?.[0]?.layers?.[0]?.inside?.[0]?.picture).toMatchObject([asset("stats")]);
    expect(projects[1]?.card?.views[0]?.phones?.[0]).toMatchObject(asset("filter"));
  });

  it.each(showcases)("shows all of $slug when Craft has its screens", ({ slug, tiles }) => {
    const [project] = toProjects([entry({ slug })]);
    const card = deck.find((item) => item.slug === slug);

    expect(project?.tiles?.map(({ views }) => views?.length)).toEqual(tiles.map(({ views }) => views?.length ?? 0));
    expect(project?.card?.views.map(({ layers }) => countFrames(layers))).toEqual(
      card?.views.map(({ layers }) => countFrames(layers))
    );
  });

  it("reads the name of a screen from a title that Craft made of the file name", () => {
    const [project] = toProjects([entry({ screens: [{ ...asset("a"), title: "Fieldbook Filter" }] })]);

    expect(project?.card?.views[0]?.phones).toHaveLength(1);
  });

  it("leaves out a view without its screen", () => {
    const [project] = toProjects([
      entry({ slug: "orrery", screens: ["graph", "layout-detail"].map((name) => screen(name, "orrery")) })
    ]);

    expect(project?.tiles?.[0]?.views?.map(({ name }) => name)).toEqual(["Graph"]);
    expect(project?.card?.views.map(({ name }) => name)).toEqual(["Graph"]);
  });

  it("shows the single picture for a project without a look or without screens", () => {
    for (const project of toProjects([entry({ slug: "brand-new" }), entry({ screens: [undefined] })])) {
      expect(project.tiles).toBeUndefined();
      expect(project.card).toBeUndefined();
      expect(project.image).toEqual(asset("a"));
    }
  });

  it("leaves out entries without a link or any picture", () => {
    const projects = toProjects([entry({ hyperLink: [] }), entry({ slug: "brand-new", image: [] }), entry()]);

    expect(projects).toHaveLength(1);
  });
});

/* The look of a project lies in several places. Whoever adds one learns here what is still missing. */
describe("the look of the projects", () => {
  const tokens = readFileSync("src/styles/tokens.css", "utf8");
  const hasToken = (name = "") => tokens.includes(`${name}:`);

  it.each(showcases)("$slug has a fill and lights that exist", ({ fill, ground, tiles }) => {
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
    expect(countFrames([{ wide, picture: "one" }])).toBe(1);
    expect(countFrames([{ wide, frame: "phone", inside: [{ wide, picture: ["one", "two"] }] }])).toBe(2);
  });
});
