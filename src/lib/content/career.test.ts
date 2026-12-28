import { describe, expect, it } from "vitest";
import type { AboutEntry } from "#lib/types/content.js";
import { groupJobs } from "./career.js";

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
