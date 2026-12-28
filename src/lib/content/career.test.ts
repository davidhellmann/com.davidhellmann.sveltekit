import { describe, expect, it } from "vitest";
import type { AboutEntry } from "#lib/types/content.js";
import { countMonths, formatMonths, groupJobs } from "./career.js";

const job = (position: string, title: string, location = "Linz") => ({
  position,
  location,
  company: [{ title, logoMonochrome: [{ svgCode: '<?xml version="1.0"?><svg></svg>' }] }]
});

describe("groupJobs", () => {
  it("puts positions in a row at the same company together and keeps the order", () => {
    const stops = groupJobs([
      job("Manager", "Dynatrace"),
      job("Developer", "Dynatrace"),
      job("Designer", "Fredmansky"),
      job("Intern", "Dynatrace")
    ] as unknown as AboutEntry["curriculumVitae"]);

    expect(stops.map(({ name, jobs }) => [name, jobs.map(({ position }) => position)])).toEqual([
      ["Dynatrace", ["Manager", "Developer"]],
      ["Fredmansky", ["Designer"]],
      ["Dynatrace", ["Intern"]]
    ]);
    expect(stops[0]?.logo).toBe("<svg></svg>");
  });
});

describe("countMonths", () => {
  const count = (...jobs: object[]) =>
    countMonths(jobs as unknown as Parameters<typeof countMonths>[0], new Date("2026-12-28T12:00:00Z"));

  it("counts the first and the last month", () => {
    expect(count({ dateStart: "9/30/2016, 10:00 PM", dateEnd: "3/30/2022, 10:00 PM" })).toBe(66);
  });

  it("runs from the first position to today", () => {
    expect(
      count(
        { dateStart: "11/30/2024, 11:00 PM", currentPosition: true },
        { dateStart: "3/31/2022, 10:00 PM", dateEnd: "11/29/2024, 11:00 PM" }
      )
    ).toBe(57);
  });

  it("is 0 without dates", () => {
    expect(count({})).toBe(0);
  });
});

describe("formatMonths", () => {
  it("leaves out what is zero", () => {
    expect([66, 36, 13, 1].map(formatMonths)).toEqual(["5 years, 6 months", "3 years", "1 year, 1 month", "1 month"]);
  });
});
