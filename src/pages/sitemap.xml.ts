import type { APIRoute } from "astro";

export const GET: APIRoute = ({ redirect }) => redirect("/sitemaps-1-sitemap.xml", 302);
