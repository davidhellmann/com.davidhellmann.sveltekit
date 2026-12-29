import { describe, expect, it } from "vitest";
import type { WorkCardEntry } from "#lib/types/content.js";
import { getClientName, getOpening, getScreens, groupWork, splitStory, toWall } from "./work.js";

const entry = (title: string, year: number, type: string, client?: string, agency?: string) =>
  ({
    title,
    postDate: `6/1/${year}, 10:00 AM`,
    workType: [{ title: type }],
    client: client ? [{ title: client }] : [],
    agency: agency ? [{ title: agency }] : []
  }) as unknown as WorkCardEntry;

describe("groupWork", () => {
  it("groups by agency, with direct clients together and own projects last", () => {
    const groups = groupWork([
      entry("Dentist", 2023, "Client", "Knut"),
      entry("Gallery", 2018, "Side Project", "Private"),
      entry("Leipzig", 2017, "Agency", "RB", "Red Bull Creative"),
      entry("World", 2016, "Agency", "Red Bull", "Red Bull Creative"),
      entry("BetterDoc", 2013, "Client", undefined, "BetterDoc")
    ]);

    expect(groups.map(({ name, years, entries }) => [name, years, entries.length])).toEqual([
      ["For clients directly", "2013 – 2023", 2],
      ["At Red Bull Creative", "2016 – 2017", 2],
      ["On the side", "2018", 1]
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

describe("getOpening", () => {
  it("turns the description into one sentence with the bold part marked", () => {
    expect(getOpening("<p><strong>RB Leipzig</strong> relaunched.</p><p>In 2017.</p>")).toBe(
      "<b>RB Leipzig</b> relaunched. In 2017."
    );
    expect(getOpening("<p></p>")).toBeUndefined();
    expect(getOpening(null)).toBeUndefined();
  });
});

describe("getScreens", () => {
  it("separates pages from phone screens and leaves the preview picture out", () => {
    const asset = (url: string, width: number) => ({ url, width });
    const split = (image: unknown[], images: unknown[]) =>
      getScreens({ image, images } as unknown as Parameters<typeof getScreens>[0]);
    const { pages, phones } = split(
      [asset("preview.jpg", 1600)],
      [asset("a.jpg", 1600), asset("b.jpg", 1200), asset("c.jpg", 375), undefined]
    );

    expect(pages.map(({ url }) => url)).toEqual(["a.jpg", "b.jpg"]);
    expect(phones.map(({ url }) => url)).toEqual(["c.jpg"]);
    expect(split([asset("preview.jpg", 1600)], []).pages).toHaveLength(1);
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
  it("fills the shortest column first and keeps the positions", () => {
    const image = (height: number) => ({ width: 100, height }) as Parameters<typeof toWall>[0][number];
    const wall = toWall([image(300), image(100), image(100), image(100)]);
    expect(wall.map((column) => column.map(({ index }) => index))).toEqual([[1, 3], [2], [0]]);
    expect(toWall([image(100)])).toHaveLength(1);
  });
});
