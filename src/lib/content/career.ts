import type { AboutEntry } from "#lib/types/content.js";
import { toIsoDay } from "#lib/utils/date.js";
import { getName } from "./entry.js";

type Job = NonNullable<NonNullable<AboutEntry["curriculumVitae"]>[number]>;

/** Craft has one entry per position. Positions in a row at the same company become one stop. */
export const groupJobs = (jobs: AboutEntry["curriculumVitae"]) => {
  const stops: { name?: string; location?: string; logo?: string; logoColor?: string; jobs: Job[] }[] = [];

  for (const job of jobs ?? []) {
    if (!job) continue;
    const name = getName(job.company);
    const [company] = job.company ?? [];
    const logos = company && "logoMonochrome" in company ? company : undefined;
    const last = stops.at(-1);

    if (last && name && last.name === name && last.location === job.location) {
      last.jobs.push(job);
      continue;
    }
    stops.push({
      name,
      location: job.location,
      logo: logos?.logoMonochrome?.[0]?.svgCode?.replace(/<\?xml.*?\?>/, ""),
      logoColor: logos?.logoColor?.[0]?.url,
      jobs: [job]
    });
  }
  return stops;
};

/** Months since the year 0, so two dates can be subtracted. */
const toMonth = (value: unknown) => {
  const [year, month] = (toIsoDay(value) ?? "").split("-").map(Number);
  return year && month ? year * 12 + month : undefined;
};

/** The length of a stop in months. The first and the last month count, whatever the day. */
export const countMonths = (jobs: readonly Job[], now = new Date()) => {
  const starts = jobs.flatMap(({ dateStart }) => toMonth(dateStart) ?? []);
  const ends = jobs.flatMap(({ dateEnd, currentPosition }) => toMonth(currentPosition ? now : dateEnd) ?? []);
  return starts.length && ends.length ? Math.max(0, Math.max(...ends) - Math.min(...starts) + 1) : 0;
};

const count = (value: number, unit: string) => (value ? `${value} ${unit}${value === 1 ? "" : "s"}` : "");

/** 66 months are "5 years, 6 months". */
export const formatMonths = (months: number) =>
  [count(Math.floor(months / 12), "year"), count(months % 12, "month")].filter(Boolean).join(", ");
