import { describe, expect, it } from "vitest";
import { formatDate, toDateTimeString } from "./date.js";

describe("date utilities", () => {
  it("converts supported values to datetime strings", () => {
    expect(toDateTimeString("2026-12-03T12:00:00Z")).toBe("2026-12-03T12:00:00Z");
    expect(toDateTimeString(new Date("2026-12-03T12:00:00Z"))).toBe("2026-12-03T12:00:00.000Z");
    expect(toDateTimeString(0)).toBe("1970-01-01T00:00:00.000Z");
    expect(toDateTimeString(null)).toBeUndefined();
  });

  it("formats dates natively matching German short-month, MM/YYYY, and YYYY", () => {
    const iso = "2026-12-03T12:00:00Z";
    expect(formatDate(iso)).toBe("03. Dez. 2026");
    expect(formatDate(iso, "DD. MMM YYYY")).toBe("03. Dez. 2026");
    expect(formatDate(iso, "MM/YYYY")).toBe("12/2026");
    expect(formatDate(iso, "YYYY")).toBe("2026");
    expect(formatDate(new Date("2026-01-05T12:00:00Z"))).toBe("05. Jan. 2026");
    expect(formatDate("not-a-date")).toBeUndefined();
    expect(formatDate(undefined)).toBeUndefined();
  });
});
