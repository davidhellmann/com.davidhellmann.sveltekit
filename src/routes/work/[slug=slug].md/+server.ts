import type { RequestHandler } from "./$types";
import { getWorkProject } from "#lib/graphql/cms-content.js";
import { renderWork } from "#lib/ai/work.js";
import { mdResponse, notFound } from "#lib/ai/helpers.js";

export const GET: RequestHandler = async ({ params }) => {
  const entry = await getWorkProject(params.slug);
  return entry ? mdResponse(renderWork(entry)) : notFound();
};
