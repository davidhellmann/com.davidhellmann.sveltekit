import type { PageServerLoad } from "./$types";
import { error } from "@sveltejs/kit";
import { getWorkArchivePage, getWorkProject } from "#lib/graphql/cms-content.js";
import { setPublicCache } from "#lib/server/cache-headers.js";
import { findPlateNumber } from "#lib/components/work/work-recipe.js";

/** Same limit as the /work index, so both share one cached CMS response. */
const WORK_ARCHIVE_LIMIT = 100;

export const load: PageServerLoad = async ({ params, setHeaders }) => {
  setPublicCache(setHeaders);
  const [entry, archive] = await Promise.all([
    getWorkProject(params.slug),
    // The plate number is decoration; never fail the page because of it.
    getWorkArchivePage(WORK_ARCHIVE_LIMIT).catch(() => undefined)
  ]);
  if (!entry) error(404, "Work entry not found");
  return { entry, plate: findPlateNumber(archive?.workEntries, entry.id) };
};
