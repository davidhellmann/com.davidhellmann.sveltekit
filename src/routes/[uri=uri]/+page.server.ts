import type { PageServerLoad } from "./$types";
import { error } from "@sveltejs/kit";
import { getPageByUri } from "#lib/graphql/cms-content.js";
import { highlightContentBlocks } from "#lib/server/shiki.js";
import { setPublicCache } from "#lib/server/cache-headers.js";

export const load: PageServerLoad = async ({ locals, params, setHeaders }) => {
  setPublicCache(setHeaders);
  const entry = await getPageByUri(params.uri, locals.preview);
  if (!entry) error(404, "Page not found");

  const { pageBuilder, ...page } = entry;

  return {
    entry: {
      ...page,
      // Sections only group blocks in Craft, the page renders them as one flow.
      contentBuilder: highlightContentBlocks(pageBuilder?.flatMap((section) => section?.contentBuilder ?? []))
    }
  };
};
