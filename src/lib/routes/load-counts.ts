import { setTimeout as wait } from "node:timers/promises";
import { toProjects } from "#lib/data/projects.js";
import { getProjectsPage, getSectionCounts } from "#lib/graphql/cms-content.js";

export interface SectionCount {
  total: number;
  /** Came in during the last 30 days. */
  recent: number;
}

const RECENT_DAYS = 30;
const PATIENCE_MS = 400;

/** A whole day, so the answer can stay in the cache. */
export const getRecentSince = (now: Date): string =>
  `>= ${new Date(now.getTime() - RECENT_DAYS * 86_400_000).toISOString().slice(0, 10)}`;

/**
 * How much there is on each main page, by its address. The navigation works without the numbers, so a slow or broken
 * CMS never holds up a page: the answer still reaches the cache and is there for the next one.
 */
export const loadCounts = async (now = new Date()): Promise<Record<string, SectionCount>> => {
  const request = Promise.all([getSectionCounts(getRecentSince(now)), getProjectsPage()]).catch((error: unknown) => {
    console.error("The numbers for the navigation are missing:", error);
    return undefined;
  });
  const data = await Promise.race([request, wait(PATIENCE_MS, undefined, { ref: false })]);
  if (!data) return {};
  const [counts, { projectEntries }] = data;

  // The projects page leaves out unfinished entries and has its own when Craft has none, so count what it shows.
  const projects = toProjects(projectEntries);
  const fromCraft = projects.filter(({ slug }) => projectEntries.some((entry) => entry.slug === slug)).length;

  return {
    "/work": { total: counts.work, recent: counts.workNew },
    "/projects": { total: projects.length, recent: Math.min(counts.projectsNew, fromCraft) },
    "/blog": { total: counts.blog, recent: counts.blogNew },
    "/photos": { total: counts.photos, recent: counts.photosNew }
  };
};
