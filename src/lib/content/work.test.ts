import { describe, expect, it } from "vitest";
import type { WorkCardEntry } from "#lib/types/content.js";
import { getClientName, getScreens, groupWork, splitStory, toWall } from "./work.js";

const entry = (title: string, year: number, type: string, client?: string, agency?: string) =>
  ({
    title,
    postDate: `6/1/${year}, 10:00 AM`,
    workType: [{ title: type }],
    client: client ? [{ title: client }] : [],
    agency: agency ? [{ title: agency }] : []
  }) as unknown as WorkCardEntry;

describe("groupWork", () => {
  it("groups by agency, with direct clients together and the group of the latest project first", () => {
    const groups = groupWork([
      entry("Gallery", 2026, "Side Project", "Private"),
      entry("Dentist", 2023, "Client", "Knut"),
      entry("Leipzig", 2017, "Agency", "RB", "Red Bull Creative"),
      entry("World", 2016, "Agency", "Red Bull", "Red Bull Creative"),
      entry("Old Gallery", 2015, "Side Project", "Private"),
      entry("BetterDoc", 2013, "Client", undefined, "BetterDoc")
    ]);

    expect(groups.map(({ name, years, entries }) => [name, years, entries.length])).toEqual([
      ["On the side", "2015 – 2026", 2],
      ["For clients directly", "2013 – 2023", 2],
      ["At Red Bull Creative", "2016 – 2017", 2]
    ]);
  });
});

describe("getClientName", () => {
  it("names the client, or the company David worked at", () => {
    expect(getClientName(entry("A", 2016, "Agency", "RB", "Fork"))).toBe("RB");
    expect(getClientName(entry("B", 2013, "Client", undefined, "BetterDoc"))).toBe("at BetterDoc");
    expect(getClientName(entry("C", 2013, "Client"))).toBeUndefined();
  });
});

describe("getScreens", () => {
  it("shows the preview picture only when there are no pages", () => {
    const split = (image: string[], images: string[], imagesMobile: string[]) => {
      const [preview, pages, phones] = [image, images, imagesMobile].map((urls) => urls.map((url) => ({ url })));
      const entry = { image: preview, images: pages, imagesMobile: phones };
      return getScreens(entry as unknown as Parameters<typeof getScreens>[0]);
    };

    expect(split(["preview"], ["a", "b"], ["c"])).toEqual({
      pages: [{ url: "a" }, { url: "b" }],
      phones: [{ url: "c" }]
    });
    expect(split(["preview"], [], [])).toEqual({ pages: [{ url: "preview" }], phones: [] });
  });
});

describe("splitStory", () => {
  it("takes the first paragraph as introduction", () => {
    expect(splitStory("<p>One</p>\n<p>Two</p><p>Three</p>")).toEqual({
      intro: "<p>One</p>",
      rest: "<p>Two</p><p>Three</p>"
    });
    expect(splitStory(undefined)).toEqual({ intro: undefined, rest: "" });
  });
});

describe("toWall", () => {
  const image = (height: number) => ({ width: 100, height });
  const getColumns = (heights: number[], columns: 2 | 3) =>
    toWall(heights.map(image), columns).map(({ column }) => column);

  it("starts from left to right, then lets the columns end almost level", () => {
    expect(getColumns([300, 100, 100, 100], 3)).toEqual([0, 1, 2, 2]);
    expect(getColumns([500, 100, 100, 300], 2)).toEqual([0, 1, 1, 1]);
    expect(getColumns([100], 3)).toEqual([0]);
  });

  it("puts every page right below the one above it", () => {
    expect(toWall([500, 100, 200, 100].map(image), 2)).toEqual([
      { column: 0, index: 0, offset: 0 },
      { column: 1, index: 0, offset: 0.2 },
      { column: 1, index: 1, offset: 1.2 },
      { column: 1, index: 2, offset: 3.2 }
    ]);
  });
});
