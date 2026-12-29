import type { APIRoute } from "astro";
import { createRssRedirectResponse } from "#lib/rss/response.js";

export const GET: APIRoute = () => createRssRedirectResponse();
