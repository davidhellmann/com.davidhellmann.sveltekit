import type { PageServerLoad } from "./$types";
import { redirect } from "@sveltejs/kit";
import { getPhotosArchivePage } from "#lib/graphql/cms-content.js";
import {
  getCanonicalFirstPageRedirect,
  getOutOfRangeRedirect,
  getTotalPages,
  parseArchivePage
} from "#lib/routes/archive.js";
import { setPublicCache } from "#lib/server/cache-headers.js";

const limit = 24;

export const load: PageServerLoad = async ({ locals, params, setHeaders }) => {
  setPublicCache(setHeaders);
  const page = parseArchivePage(params.page);
  const canonicalRedirect = getCanonicalFirstPageRedirect(page, params.page, "/photos");

  if (canonicalRedirect) {
    redirect(301, canonicalRedirect);
  }

  const offset = (page - 1) * limit;
  const { photosEntry, entries, entryCount } = await getPhotosArchivePage({ limit, offset }, locals.preview);
  const totalPages = getTotalPages(entryCount, limit);
  const outOfRangeRedirect = getOutOfRangeRedirect(page, totalPages, "/photos");

  if (outOfRangeRedirect) {
    redirect(307, outOfRangeRedirect);
  }

  return {
    photosEntry,
    entries,
    entryCount,
    totalPages,
    page
  };
};
