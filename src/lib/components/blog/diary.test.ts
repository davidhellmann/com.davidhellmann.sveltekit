import { describe, expect, it } from "vitest";
import {
  UNDATED,
  cleanTitle,
  estimateReadingMinutes,
  groupByYear,
  isShortTitle,
  toFolio,
  toFolioDate
} from "./diary.js";

describe("toFolioDate", () => {
  it("formats an ISO date as day/month folio parts", () => {
    expect(toFolioDate("2026-06-30T10:15:00.000Z")).toEqual({
      iso: "2026-06-30",
      year: "2026",
      day: "30",
      month: "06",
      monthName: "Jun",
      long: "30 June 2026"
    });
  });

  it("uses the diary time zone, not UTC, for the calendar day", () => {
    // 23:30 UTC on 31 Dec is already 1 Jan in Vienna.
    expect(toFolioDate("2025-12-31T23:30:00Z")?.iso).toBe("2026-01-01");
  });

  it("reads Craft's short format as Vienna wall time, independent of the runtime zone", () => {
    // 11:56 PM on 30 Dec in Vienna must stay 30 Dec (UTC would already be 22:56, a UTC parse of the
    // wall time would roll it over to 31 Dec in Vienna).
    expect(toFolioDate("12/30/2021, 11:56 PM")?.iso).toBe("2021-12-30");
    expect(toFolioDate("7/7/2017, 10:08 AM")).toMatchObject({ iso: "2017-07-07", long: "7 July 2017" });
    expect(toFolioDate("1/1/2026, 12:05 AM")?.iso).toBe("2026-01-01");
    expect(toFolioDate("6/30/2026, 12:00 PM")?.iso).toBe("2026-06-30");
  });

  it("returns undefined for missing or invalid dates", () => {
    expect(toFolioDate(undefined)).toBeUndefined();
    expect(toFolioDate("")).toBeUndefined();
    expect(toFolioDate("invalid")).toBeUndefined();
  });
});

describe("groupByYear", () => {
  it("keeps order and groups consecutive entries per year", () => {
    const groups = groupByYear([
      { id: "a", postDate: "2026-03-01T12:00:00Z" },
      { id: "b", postDate: "2026-01-01T12:00:00Z" },
      { id: "c", postDate: "2024-05-01T12:00:00Z" },
      { id: "d", postDate: undefined }
    ]);

    expect(groups.map((group) => [group.year, group.entries.map((entry) => entry.id)])).toEqual([
      ["2026", ["a", "b"]],
      ["2024", ["c"]],
      [UNDATED, ["d"]]
    ]);
  });

  it("returns no groups for no entries", () => {
    expect(groupByYear([])).toEqual([]);
  });
});

describe("text helpers", () => {
  it("pads folios", () => {
    expect(toFolio(7)).toBe("07");
    expect(toFolio(12)).toBe("12");
  });

  it("flattens $ line breaks in CMS titles", () => {
    expect(cleanTitle("Thoughts$ and $notes")).toBe("Thoughts and notes");
    expect(cleanTitle(undefined)).toBe("");
  });

  it("detects short titles", () => {
    expect(isShortTitle("Hello Svelte")).toBe(true);
    expect(isShortTitle("A considerably longer article title about headless CMS")).toBe(false);
  });
});

describe("estimateReadingMinutes", () => {
  it("counts words in rich text, quotes and (double) code", () => {
    const words = (n: number) => Array.from({ length: n }, () => "word").join(" ");
    expect(
      estimateReadingMinutes([
        { __typename: "block_text_Entry", richText: `<p>${words(330)}</p><p>${words(330)}</p>` },
        { __typename: "block_quote_Entry", quote: words(40) },
        { __typename: "block_code_Entry", codeSnippet: { value: words(100) } },
        null,
        {}
      ])
    ).toBe(4); // (660 + 40 + 200) / 220 ≈ 4.1
  });

  it("never returns less than a minute", () => {
    expect(estimateReadingMinutes([])).toBe(1);
    expect(estimateReadingMinutes(undefined)).toBe(1);
  });
});
