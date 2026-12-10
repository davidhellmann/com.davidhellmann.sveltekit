import type { PageServerLoad } from "./$types";
import { error } from "@sveltejs/kit";
import { getAbout } from "#lib/graphql/cms-content.js";
import { setPublicCache } from "#lib/server/cache-headers.js";

export const load: PageServerLoad = async ({ locals, setHeaders }) => {
  setPublicCache(setHeaders);
  const entry = await getAbout(locals.preview);
  if (!entry) error(404, "About page not found");

  return { entry };
};
