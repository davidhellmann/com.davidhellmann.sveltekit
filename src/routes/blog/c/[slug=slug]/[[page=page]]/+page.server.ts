import type { PageServerLoad } from "./$types";
import { error, redirect } from "@sveltejs/kit";
import { getBlogCategoryPage } from "#lib/graphql/cms-content.js";
import {
  getCanonicalFirstPageRedirect,
  getOutOfRangeRedirect,
  getTotalPages,
  parseArchivePage
} from "#lib/routes/archive.js";
import { setPublicCache } from "#lib/server/cache-headers.js";

const limit = 48;

export const load: PageServerLoad = async ({ locals, params, setHeaders }) => {
  setPublicCache(setHeaders);
  const page = parseArchivePage(params.page);
  const offset = (page - 1) * limit || 0;

  const { categoryEntry, entries, entryCount } = await getBlogCategoryPage(
    {
      slug: params.slug,
      limit,
      offset
    },
    locals.preview
  );

  if (!categoryEntry) error(404, "Blog category not found");

  const totalPages = getTotalPages(entryCount, limit);

  const canonicalPath = categoryEntry.uri ? `/${categoryEntry.uri}` : undefined;
  const canonicalRedirect = getCanonicalFirstPageRedirect(page, params.page, canonicalPath);
  const outOfRangeRedirect = getOutOfRangeRedirect(page, totalPages, canonicalPath);

  // Redirect /slug/1 to /slug
  if (canonicalRedirect) {
    redirect(301, canonicalRedirect);
  }

  if (outOfRangeRedirect) {
    redirect(307, outOfRangeRedirect);
  }

  return {
    categoryEntry,
    entries,
    entryCount,
    totalPages,
    page
  };
};
