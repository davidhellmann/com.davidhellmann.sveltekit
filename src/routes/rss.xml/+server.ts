import type { RequestHandler } from "./$types";
import { getBlogFeedPosts } from "#lib/graphql/cms-content.js";
import { renderBlogRssFeed } from "#lib/rss/blog-feed.js";
import { createRssXmlResponse } from "#lib/rss/response.js";

export const GET: RequestHandler = async () => {
  const entries = await getBlogFeedPosts(20);
  return createRssXmlResponse(renderBlogRssFeed(entries));
};
