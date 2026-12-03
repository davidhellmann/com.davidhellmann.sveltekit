import type { RequestHandler } from "./$types";
import { SITE_URL } from "#lib/ai/helpers.js";
import { getLlmsIndex } from "#lib/graphql/cms-content.js";
import { PUBLIC_FEED_CACHE_HEADERS } from "#lib/server/cache-headers.js";

type Entry = {
  slug?: string | null;
  title?: string | null;
  customTitle?: string | null;
  descriptionPlain?: string | null;
};

const line = (e: Entry, section: "blog" | "work") => {
  const title = e.customTitle?.trim() || e.title?.trim() || e.slug || "Untitled";
  const url = `${SITE_URL}/${section}/${e.slug}.md`;
  const desc = e.descriptionPlain?.trim().replace(/\s+/g, " ");
  return desc ? `- [${title}](${url}): ${desc}` : `- [${title}](${url})`;
};

export const GET: RequestHandler = async () => {
  const { blog, work } = await getLlmsIndex({ blogLimit: 1000, workLimit: 1000 });
  const blogEntries = blog as Entry[];
  const workEntries = work as Entry[];

  const body = [
    "# David Hellmann Full LLM Index",
    "",
    "> Complete markdown index for David Hellmann's personal website. Use `/llms.txt` for a shorter curated entry point.",
    "",
    "## About",
    "",
    `- [About David Hellmann](${SITE_URL}/about.md): CV, awards and biography.`,
    "",
    "## Blog",
    "",
    ...blogEntries.map((e) => line(e, "blog")),
    "",
    "## Work",
    "",
    ...workEntries.map((e) => line(e, "work")),
    ""
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      ...PUBLIC_FEED_CACHE_HEADERS
    }
  });
};
