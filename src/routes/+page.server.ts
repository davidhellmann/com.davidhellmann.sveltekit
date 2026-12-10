import type { PageServerLoad } from "./$types";
import { getHomePage } from "#lib/graphql/cms-content.js";
import { setPublicCache } from "#lib/server/cache-headers.js";

export const load: PageServerLoad = async ({ locals, setHeaders }) => {
  setPublicCache(setHeaders);
  return getHomePage(locals.preview);
};
