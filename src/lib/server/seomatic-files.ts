import type { APIRoute } from "astro";
import { getSeomaticData } from "#lib/graphql/cms-content.js";
import { textResponse } from "./text-response.js";

/** Serves robots.txt, humans.txt, the sitemaps and everything else that SEOmatic writes in Craft. */
export const serveSeomaticFile =
  (extension: "txt" | "xml" | "xsl"): APIRoute =>
  async ({ params }) => {
    const { seomatic } = await getSeomaticData({ site: "davidhellmann_com", uri: "__home__" });
    const files = [
      ...(seomatic?.frontendTemplates ?? []),
      ...(seomatic?.sitemapIndexes ?? []),
      ...(seomatic?.sitemaps ?? []),
      seomatic?.sitemapStyles
    ];
    const file = files.find((item) => item?.filename === `${params.file}.${extension}`);

    if (!file?.contents) return new Response("Not Found", { status: 404, headers: { "Content-Type": "text/plain" } });
    return textResponse(file.contents, extension === "txt" ? "text/plain" : "application/xml");
  };
