import { describe, expect, it } from "vitest";
import { toYear, toYearSpan } from "./about-dates.js";

describe("about itinerary dates", () => {
  it("reads the year from Craft short formats, ISO strings, and dates", () => {
    expect(toYear("6/27/24")).toBe("2024");
    expect(toYear("27.06.99")).toBe("1999");
    expect(toYear("27.06.2014")).toBe("2014");
    expect(toYear("2019-03-01T00:00:00+01:00")).toBe("2019");
    expect(toYear(new Date(2021, 4, 1))).toBe("2021");
  });

  it("returns undefined for empty or unreadable values", () => {
    expect(toYear(undefined)).toBeUndefined();
    expect(toYear("")).toBeUndefined();
    expect(toYear("someday")).toBeUndefined();
    expect(toYear({})).toBeUndefined();
  });

  it("builds visible and spoken spans", () => {
    expect(toYearSpan("1/1/16", "12/31/19")).toEqual({ label: "2016 – 2019", spoken: "2016 to 2019" });
    expect(toYearSpan("1/1/21", "12/31/22", true)).toEqual({ label: "2021 – today", spoken: "2021 to today" });
    expect(toYearSpan("1/1/20", "12/31/20")).toEqual({ label: "2020", spoken: "2020" });
    expect(toYearSpan("1/1/20", null)).toEqual({ label: "2020", spoken: "since 2020" });
    expect(toYearSpan(null, null)).toBeUndefined();
  });
});
