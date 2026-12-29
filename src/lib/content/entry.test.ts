import { describe, expect, it } from "vitest";
import { getName, getNames, getTitle, toNeighbour } from "./entry.js";

describe("getTitle", () => {
  it("prefers the custom title", () => {
    expect(getTitle({ title: "Title", customTitle: " Custom " })).toBe("Custom");
    expect(getTitle({ title: "Title", customTitle: " " })).toBe("Title");
    expect(getTitle({})).toBe("");
  });
});

describe("getNames", () => {
  it("leaves out empty items", () => {
    expect(getNames([{ title: "A" }, null, {}, { title: "B" }])).toEqual(["A", "B"]);
    expect(getName(undefined)).toBeUndefined();
  });
});

describe("toNeighbour", () => {
  it("names the entry and joins the small line", () => {
    const entry = { uri: "blog/post", title: "Post" };
    expect(toNeighbour(entry, () => ({ meta: ["2026", undefined, "Design"] }))).toEqual({
      href: "/blog/post",
      title: "Post",
      meta: "2026 · Design"
    });
  });

  it("is missing at the end of the list", () => {
    expect(toNeighbour({}, () => ({ meta: [] }))).toBeUndefined();
    expect(toNeighbour(undefined, () => ({ meta: [] }))).toBeUndefined();
  });
});
