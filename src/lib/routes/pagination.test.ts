import { describe, expect, it } from "vitest";
import { getPageNumbers } from "./pagination.js";

describe("getPageNumbers", () => {
  it("shows every page of a short archive", () => {
    expect(getPageNumbers(1, 3)).toEqual([1, 2, 3]);
  });

  it("marks gaps with 0", () => {
    expect(getPageNumbers(1, 9)).toEqual([1, 2, 3, 0, 9]);
    expect(getPageNumbers(5, 9)).toEqual([1, 0, 4, 5, 6, 0, 9]);
    expect(getPageNumbers(9, 9)).toEqual([1, 0, 7, 8, 9]);
  });

  it("copes with a single page", () => {
    expect(getPageNumbers(1, 1)).toEqual([1]);
  });
});
