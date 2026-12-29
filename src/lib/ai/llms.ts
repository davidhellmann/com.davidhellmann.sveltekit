import { getTitle } from "#lib/content/entry.js";
import { SITE_URL } from "#lib/data/site.js";

export type LlmsEntry = {
  slug?: string | null;
  title?: string | null;
  customTitle?: string | null;
  descriptionPlain?: string | null;
};

type LlmsIndex = { blog: readonly LlmsEntry[]; work: readonly LlmsEntry[] };

const toList = (section: "blog" | "work", entries: readonly LlmsEntry[]) =>
  entries.map((entry) => {
    const title = getTitle(entry) || entry.slug || "Untitled";
    const link = `- [${title}](${SITE_URL}/${section}/${entry.slug}.md)`;
    const description = entry.descriptionPlain?.trim().replace(/\s+/g, " ");
    return description ? `${link}: ${description}` : link;
  });

const about = `- [About David Hellmann](${SITE_URL}/about.md): CV, awards and biography.`;

/** The short entry point for language models, `/llms.txt`. */
export const renderLlms = ({ blog, work }: LlmsIndex): string =>
  [
    "# David Hellmann",
    "",
    "> Personal website of David Hellmann — designer, developer, photographer based in Linz, Austria. Blog posts on design and engineering, selected work, and an about page with CV and awards.",
    "",
    "Markdown versions of the primary content live next to their canonical routes, for example `/about.md` and `/blog/<slug>.md`. This file is intentionally curated for quick LLM context; the complete index is available at `/llms-full.txt`.",
    "",
    "## About",
    "",
    about,
    "",
    "## Recent Blog Posts",
    "",
    ...toList("blog", blog),
    "",
    "## Selected Work",
    "",
    ...toList("work", work),
    "",
    "## Optional",
    "",
    `- [Full LLM content index](${SITE_URL}/llms-full.txt): Complete list of blog and work markdown resources.`,
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
    ""
  ].join("\n");

/** Everything there is, `/llms-full.txt`. */
export const renderLlmsFull = ({ blog, work }: LlmsIndex): string =>
  [
    "# David Hellmann Full LLM Index",
    "",
    "> Complete markdown index for David Hellmann's personal website. Use `/llms.txt` for a shorter curated entry point.",
    "",
    "## About",
    "",
    about,
    "",
    "## Blog",
    "",
    ...toList("blog", blog),
    "",
    "## Work",
    "",
    ...toList("work", work),
    ""
  ].join("\n");
