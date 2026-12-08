import { describe, expect, it } from "vitest";
import { jp } from "#lib/data/japanese.js";
import { toKanjiNumber } from "./kanjiNumber";

describe("toKanjiNumber", () => {
  it.each([
    [0, "〇"],
    [7, "七"],
    [10, "十"],
    [12, "十二"],
    [45, "四十五"],
    [100, "百"],
    [214, "二百十四"],
    [2026, "二千二十六"],
    [9999, "九千九百九十九"]
  ])("%i → %s", (value, expected) => {
    expect(toKanjiNumber(value)).toBe(expected);
  });

  it("falls back to Latin digits outside 0–9999", () => {
    expect(toKanjiNumber(10000)).toBe("10000");
    expect(toKanjiNumber(-1)).toBe("-1");
    expect(toKanjiNumber(1.5)).toBe("1.5");
  });

  it("only uses glyphs that are in the subset font", () => {
    const sample = Array.from({ length: 10000 }, (_, n) => toKanjiNumber(n)).join("");
    const missing = [...new Set(sample)].filter((glyph) => !jp.numerals.includes(glyph));
    expect(missing).toEqual([]);
  });
});
