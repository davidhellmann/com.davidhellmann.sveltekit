import type { APIRoute } from "astro";
import { renderAbout } from "#lib/ai/about.js";
import { mdResponse, notFound } from "#lib/ai/helpers.js";
import { getAbout } from "#lib/graphql/cms-content.js";

export const GET: APIRoute = async () => {
  const entry = await getAbout();
  return entry ? mdResponse(renderAbout(entry)) : notFound();
};
