import type { RequestHandler } from "./$types";
import { getBlogPost } from "#lib/graphql/cms-content.js";
import { renderBlog } from "#lib/ai/blog.js";
import { mdResponse, notFound } from "#lib/ai/helpers.js";

export const GET: RequestHandler = async ({ params }) => {
  const entry = await getBlogPost(params.slug);
  return entry ? mdResponse(renderBlog(entry)) : notFound();
};
