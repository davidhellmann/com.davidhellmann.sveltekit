import { describe, expect, it } from "vitest";
import {
  findPlateNumber,
  formatPlateNumber,
  getLinkHost,
  getWorkAreas,
  getWorkMeta,
  getWorkPalette,
  getWorkYear,
  toPlainText
} from "./work-recipe";

describe("work recipe helpers", () => {
  it("pads plate numbers like book folios", () => {
    expect(formatPlateNumber(7)).toBe("07");
    expect(formatPlateNumber(12)).toBe("12");
    expect(formatPlateNumber(104)).toBe("104");
  });

  it("reads the year from a post date", () => {
    expect(getWorkYear("2021-06-01T10:00:00+02:00")).toBe("2021");
    expect(getWorkYear(undefined)).toBeUndefined();
    expect(getWorkYear("not a date")).toBeUndefined();
  });

  it("finds the plate number of a project in archive order", () => {
    const entries = [{ id: "a" }, { id: "b" }, { id: "c" }];
    expect(findPlateNumber(entries, "b")).toEqual({ number: 2, total: 3 });
    expect(findPlateNumber(entries, "x")).toBeUndefined();
    expect(findPlateNumber(undefined, "a")).toBeUndefined();
  });

  it("builds the meta row only from available fields", () => {
    const meta = getWorkMeta({
      client: [{ __typename: "page_company_Entry", id: "1", title: "Acme" }],
      agency: [],
      workType: [{ __typename: "page_workType_Entry", id: "2", title: "Website" }],
      postDate: "2020-01-15T00:00:00Z"
    } as never);

    expect(meta).toEqual([
      { label: "Client", value: "Acme" },
      { label: "Category", value: "Website" },
      { label: "Year", value: "2020", datetime: "2020" }
    ]);
    expect(getWorkMeta(undefined)).toEqual([]);
  });

  it("lists work areas and a clean palette", () => {
    expect(getWorkAreas({ workAreas: [{ title: "Design" }, { title: " " }, { title: "Frontend" }] } as never)).toEqual([
      "Design",
      "Frontend"
    ]);
    expect(
      getWorkPalette({
        colors: [{ color: "#ff5500" }, { color: "#FF5500" }, { color: "red" }, { color: "#000" }, {}]
      } as never)
    ).toEqual(["#FF5500", "#000"]);
  });

  it("turns CMS markup into plain text", () => {
    expect(toPlainText("<p>Great   <strong>work</strong></p>")).toBe("Great work");
    expect(toPlainText("<p></p>")).toBeUndefined();
    expect(toPlainText(undefined)).toBeUndefined();
  });

  it("labels project links by host", () => {
    expect(getLinkHost("https://www.example.com/path")).toBe("example.com");
    expect(getLinkHost("not a url")).toBe("not a url");
    expect(getLinkHost(undefined)).toBeUndefined();
  });
});
