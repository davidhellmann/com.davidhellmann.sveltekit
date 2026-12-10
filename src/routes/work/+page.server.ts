import type { PageServerLoad } from "./$types";
import { getWorkArchivePage } from "#lib/graphql/cms-content.js";
import { setPublicCache } from "#lib/server/cache-headers.js";

export const load: PageServerLoad = async ({ locals, setHeaders }) => {
  setPublicCache(setHeaders);
  return getWorkArchivePage(100, locals.preview);
};
