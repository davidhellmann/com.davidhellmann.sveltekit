import { getName, getNames, getTitle } from "#lib/content/entry.js";
import type { BlogSingleEntry } from "#lib/types/content.js";
import { toIsoDay } from "#lib/utils/date.js";
import { SITE_URL } from "#lib/data/site.js";
import { frontmatter, imageMd, renderBlocks, join } from "./helpers.js";

export const renderBlog = (entry: BlogSingleEntry): string => {
  const title = getTitle(entry) || "Untitled";
  const description = entry.descriptionPlain?.trim();

  const fm = frontmatter({
    title,
    description,
    date: toIsoDay(entry.postDate),
    category: getName(entry.category),
    topics: getNames(entry.topics),
    canonical: `${SITE_URL}/blog/${entry.slug}`,
    section: "blog"
  });

  const hero = imageMd(entry.image?.[0]);
  const body = renderBlocks(entry.contentBuilder);

  return join([fm, `# ${title}`, description, hero, body]);
};
