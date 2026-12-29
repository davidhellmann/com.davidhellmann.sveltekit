import { describe, expect, it } from "vitest";
import { getArchiveRedirect, getTotalPages, getWindow, isPageParam, parsePage } from "./archive.js";

describe("archive routes", () => {
  it("reads the page from the address", () => {
    expect(parsePage(undefined)).toBe(1);
    expect(parsePage("4")).toBe(4);
    expect(parsePage("0")).toBeUndefined();
    expect(parsePage("04")).toBeUndefined();
    expect(parsePage("nope")).toBeUndefined();
    expect(parsePage("99999999999")).toBeUndefined();
  });

  it("tells pages from entries", () => {
    expect(isPageParam("2")).toBe(true);
    expect(isPageParam("2010-das-neue-jahr")).toBe(false);
    expect(isPageParam(undefined)).toBe(false);
  });

  it("calculates windows and totals", () => {
    expect(getWindow(3)).toEqual({ limit: 24, offset: 48 });
    expect(getTotalPages(0)).toBe(0);
    expect(getTotalPages(24)).toBe(1);
    expect(getTotalPages(25)).toBe(2);
  });

  it("keeps one address per page", () => {
    const archive = { total: 208, path: "/blog" };
    expect(getArchiveRedirect({ ...archive, param: undefined, page: 1 })).toBeUndefined();
    expect(getArchiveRedirect({ ...archive, param: "9", page: 9 })).toBeUndefined();
    expect(getArchiveRedirect({ ...archive, param: "1", page: 1 })).toEqual(["/blog", 301]);
    expect(getArchiveRedirect({ ...archive, param: "10", page: 10 })).toEqual(["/blog/9", 307]);
    expect(getArchiveRedirect({ total: 5, path: "/blog/c/design", param: "2", page: 2 })).toEqual([
      "/blog/c/design",
      307
    ]);
  });
});
