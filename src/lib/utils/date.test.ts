import { describe, expect, it } from "vitest";
import { formatDate, toDateTimeString, toIsoDate } from "./date.js";

describe("date utilities", () => {
  it("converts supported values to datetime strings", () => {
    expect(toDateTimeString("2026-12-03T12:00:00Z")).toBe("2026-12-03T12:00:00Z");
    expect(toDateTimeString(new Date("2026-12-03T12:00:00Z"))).toBe("2026-12-03T12:00:00.000Z");
    expect(toDateTimeString(0)).toBe("1970-01-01T00:00:00.000Z");
    expect(toDateTimeString(null)).toBeUndefined();
  });

  it("reads Craft dates as UTC and shows them in the time of Linz", () => {
    expect(formatDate("11/30/2024, 11:00 PM")).toBe("1 December 2024");
    expect(formatDate("11/14/2026, 12:00 AM", "dayMonth")).toBe("14 Nov");
    expect(toIsoDate("5/7/2021, 9:51 PM")).toBe("2021-05-07T21:51:00.000Z");
  });

  it("offers one format per place", () => {
    const iso = "2026-12-03T12:00:00Z";
    expect(formatDate(iso)).toBe("3 December 2026");
    expect(formatDate(iso, "date")).toBe("3 Dec 2026");
    expect(formatDate(iso, "month")).toBe("December");
    expect(formatDate(iso, "year")).toBe("2026");
  });

  it("ignores missing and broken values", () => {
    expect(formatDate("not-a-date")).toBeUndefined();
    expect(formatDate(undefined)).toBeUndefined();
  });
});
