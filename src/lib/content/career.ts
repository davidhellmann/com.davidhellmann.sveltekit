import type { AboutEntry } from "#lib/types/content.js";

type Job = NonNullable<NonNullable<AboutEntry["curriculumVitae"]>[number]>;

/** Craft has one entry per position. Positions in a row at the same company become one stop. */
export const groupJobs = (jobs: AboutEntry["curriculumVitae"]) => {
  const stops: { name?: string; location?: string; logo?: string; logoColor?: string; jobs: Job[] }[] = [];

  for (const job of jobs ?? []) {
    if (!job) continue;
    const [entry] = job.company ?? [];
    const company = entry && "title" in entry ? entry : undefined;
    const last = stops.at(-1);

    if (last && company?.title && last.name === company.title && last.location === job.location) {
      last.jobs.push(job);
      continue;
    }
    stops.push({
      name: company?.title,
      location: job.location,
      logo: company?.logoMonochrome?.[0]?.svgCode?.replace(/<\?xml.*?\?>/, ""),
      logoColor: company?.logoColor?.[0]?.url,
      jobs: [job]
    });
  }
  return stops;
};
