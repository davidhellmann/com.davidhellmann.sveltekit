import type { PageServerLoad } from "./$types";
import { error } from "@sveltejs/kit";
import { getWorkProject } from "#lib/graphql/cms-content.js";
import { getWorkDesign } from "#lib/data/work-design.js";
import { createWorkShowcase } from "#lib/work/showcase.js";
import { setPublicCache } from "#lib/server/cache-headers.js";

export const load: PageServerLoad = async ({ locals, params, setHeaders }) => {
  setPublicCache(setHeaders);
  const entry = await getWorkProject(params.slug, locals.preview);
  if (!entry) error(404, "Work entry not found");
  // Without a design there is neither a showcase nor a theme, and the classic page is shown.
  return { entry, ...createWorkShowcase(entry, getWorkDesign(params.slug)) };
};
