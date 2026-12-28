import type { BlogSingleEntry } from "#lib/types/content.js";
import { toIsoDay } from "#lib/utils/date.js";
import { SITE_URL } from "#lib/data/site.js";
import { frontmatter, imageMd, renderBlocks, join } from "./helpers.js";

export const renderBlog = (entry: BlogSingleEntry): string => {
  const title = entry.customTitle?.trim() || entry.title?.trim() || "Untitled";
  const description = entry.descriptionPlain?.trim();
  const category = entry.category?.[0]?.title ?? null;
  const topics = (entry.topics ?? []).map((t) => t?.title).filter((t): t is string => Boolean(t));

  const fm = frontmatter({
    title,
    description,
    date: toIsoDay(entry.postDate),
    category,
    topics,
    canonical: `${SITE_URL}/blog/${entry.slug}`,
    section: "blog"
  });

  const hero = imageMd(entry.image?.[0]);
  const body = renderBlocks(entry.contentBuilder);

  return join([fm, `# ${title}`, description, hero, body]);
};
