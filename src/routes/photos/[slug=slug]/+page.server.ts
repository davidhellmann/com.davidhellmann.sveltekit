import type { PageServerLoad } from "./$types";
import { error } from "@sveltejs/kit";
import { getPhotoGallery } from "#lib/graphql/cms-content.js";
import { setPublicCache } from "#lib/server/cache-headers.js";

export const load: PageServerLoad = async ({ locals, params, setHeaders }) => {
  setPublicCache(setHeaders);
  const entry = await getPhotoGallery(params.slug, locals.preview);
  if (!entry) error(404, "Photo gallery not found");
  return { entry };
};
