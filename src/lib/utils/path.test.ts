import { describe, expect, it } from "vitest";
import { isWithin } from "./path.js";

describe("isWithin", () => {
  it("knows the pages below a section", () => {
    expect(isWithin("/blog", "/blog")).toBe(true);
    expect(isWithin("/blog/a-post", "/blog")).toBe(true);
    expect(isWithin("/blogroll", "/blog")).toBe(false);
  });

  it("only takes the start page itself for the start page", () => {
    expect(isWithin("/", "/")).toBe(true);
    expect(isWithin("/work", "/")).toBe(false);
  });
});
