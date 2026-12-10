import type { PageServerLoad } from "./$types";
import { error } from "@sveltejs/kit";
import { getPageByUri } from "#lib/graphql/cms-content.js";
import { setPublicCache } from "#lib/server/cache-headers.js";

export const load: PageServerLoad = async ({ locals, params, setHeaders }) => {
  setPublicCache(setHeaders);
  const entry = await getPageByUri(params.uri, locals.preview);
  if (!entry) error(404, "Page not found");

  return { entry };
};
