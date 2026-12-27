import type { APIRoute } from "astro";
import { renderBlog } from "#lib/ai/blog.js";
import { mdResponse, notFound } from "#lib/ai/helpers.js";
import { getBlogPost } from "#lib/graphql/cms-content.js";

export const GET: APIRoute = async ({ params }) => {
  const entry = await getBlogPost(params.slug ?? "");
  return entry ? mdResponse(renderBlog(entry)) : notFound();
};
