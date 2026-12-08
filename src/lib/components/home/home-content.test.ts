import { describe, expect, it } from "vitest";
import { buildChapters, buildCoverBlurb, parseCoverTitle } from "./home-content";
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
  it("lists the four chapters in reading order with counts in words", () => {
    const chapters = buildChapters({ work: 12, blog: 1, photos: 0 });

    expect(chapters.map((c) => [c.title, c.href, c.count])).toEqual([
      ["Work", "/work", "12 projects"],
      ["Blog", "/blog", "1 article"],
      ["Photos", "/photos", "0 photo sets"],
      ["About", "/about", undefined]
    ]);
  });

  it("only uses Japanese labels from the subset string table", () => {
    const allowed = new Set<string>(Object.values(jp));
    for (const chapter of buildChapters({ work: 1, blog: 1, photos: 1 })) {
      expect(allowed.has(chapter.jp)).toBe(true);
    }
  });
});

describe("buildCoverBlurb", () => {
  it("reads like a book cover blurb and skips empty chapters", () => {
    expect(buildCoverBlurb({ work: 24, blog: 80, photos: 31 })).toBe("With 24 projects, 80 articles & 31 photo sets");
    expect(buildCoverBlurb({ work: 1, blog: 0, photos: 2 })).toBe("With 1 project & 2 photo sets");
    expect(buildCoverBlurb({ work: 0, blog: 0, photos: 0 })).toBeUndefined();
  });
});
