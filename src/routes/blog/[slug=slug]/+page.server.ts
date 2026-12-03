import type { PageServerLoad } from "./$types";
import { error } from "@sveltejs/kit";
import { getBlogPost } from "#lib/graphql/cms-content.js";
import { highlightContentBlocks } from "#lib/server/shiki.js";
import { setPublicCache } from "#lib/server/cache-headers.js";

export const load: PageServerLoad = async ({ params, setHeaders }) => {
  setPublicCache(setHeaders);
  const entry = await getBlogPost(params.slug);
  if (!entry) error(404, "Blog post not found");
  return {
    entry: {
      ...entry,
      contentBuilder: highlightContentBlocks(entry.contentBuilder)
    }
  };
};
