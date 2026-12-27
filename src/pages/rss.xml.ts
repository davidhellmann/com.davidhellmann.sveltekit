import type { APIRoute } from "astro";
import { getBlogFeedPosts } from "#lib/graphql/cms-content.js";
import { renderBlogRssFeed } from "#lib/rss/blog-feed.js";
import { createRssXmlResponse } from "#lib/rss/response.js";

export const GET: APIRoute = async () => createRssXmlResponse(renderBlogRssFeed(await getBlogFeedPosts(20)));
