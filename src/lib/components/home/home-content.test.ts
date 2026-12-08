import { describe, expect, it } from "vitest";
import { buildChapters, buildCoverBlurb, formatFolio, parseCoverTitle } from "./home-content";
import { jp } from "#lib/data/japanese.js";

describe("parseCoverTitle", () => {
  it("splits the CMS title on $ and fits the longest word", () => {
    expect(parseCoverTitle("Hello, I am$David Hellmann")).toEqual({
      lines: ["Hello, I am", "David Hellmann"],
      fit: 8
    });
  });

  it("falls back to the author name and never fits fewer than five glyphs", () => {
    expect(parseCoverTitle(undefined)).toEqual({ lines: ["David", "Hellmann"], fit: 8 });
    expect(parseCoverTitle("  ")).toEqual({ lines: ["David", "Hellmann"], fit: 8 });
    expect(parseCoverTitle("Hi")).toEqual({ lines: ["Hi"], fit: 5 });
  });
});

describe("chapters", () => {
  it("lists the four chapters in reading order with zero-padded folios and spoken labels", () => {
    const chapters = buildChapters({ work: 12, blog: 1, photos: 0 });

    expect(chapters.map((c) => [c.number, c.title, c.href, c.folio, c.folioLabel])).toEqual([
      [1, "Work", "/work", "12", "12 projects"],
      [2, "Blog", "/blog", "01", "1 diary entry"],
      [3, "Photos", "/photos", "00", "0 photo sets"],
      [4, "About", "/about", "01", "1 page"]
    ]);
  });

  it("only uses Japanese labels from the subset string table", () => {
    const allowed = new Set<string>(Object.values(jp));
    for (const chapter of buildChapters({ work: 1, blog: 1, photos: 1 })) {
      expect(allowed.has(chapter.jp)).toBe(true);
    }
  });

  it("formats folios like page numbers", () => {
    expect(formatFolio(7)).toBe("07");
    expect(formatFolio(124)).toBe("124");
  });
});

describe("buildCoverBlurb", () => {
  it("reads like a book cover blurb and skips empty chapters", () => {
    expect(buildCoverBlurb({ work: 24, blog: 80, photos: 31 })).toBe(
      "With 24 projects, 80 diary entries & 31 photo sets"
    );
    expect(buildCoverBlurb({ work: 1, blog: 0, photos: 2 })).toBe("With 1 project & 2 photo sets");
    expect(buildCoverBlurb({ work: 0, blog: 0, photos: 0 })).toBeUndefined();
  });
});
