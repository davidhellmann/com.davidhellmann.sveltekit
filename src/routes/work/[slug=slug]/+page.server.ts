import type { PageServerLoad } from "./$types";
import { error } from "@sveltejs/kit";
import { getWorkProject } from "#lib/graphql/cms-content.js";
import { setPublicCache } from "#lib/server/cache-headers.js";

export const load: PageServerLoad = async ({ locals, params, setHeaders }) => {
  setPublicCache(setHeaders);
  const entry = await getWorkProject(params.slug, locals.preview);
  if (!entry) error(404, "Work entry not found");
  return { entry };
};
