import { getBlogCategories, getBlogTags } from "#lib/content/blog.js";
import type { PreviewTokens } from "#lib/graphql/client.server.js";
import { getBlogArchivePage, getBlogCategoryPage, getBlogIndex, getBlogTopicPage } from "#lib/graphql/cms-content.js";
import { loadArchive } from "./load-archive.js";

type Index = Awaited<ReturnType<typeof getBlogIndex>>;

const withCategories = (index: Index) => ({ kind: "categories" as const, terms: getBlogCategories(index) });

const withTags = (slug: string) => (index: Index) => ({ kind: "tags" as const, terms: getBlogTags(index, slug) });

/** Runs a list and the index for its menu side by side. */
const withMenu = async <T extends object, M extends object>(
  list: Promise<T | undefined>,
  getMenu: (index: Index) => M,
  tokens?: PreviewTokens
) => {
  const [archive, index] = await Promise.all([list, getBlogIndex(tokens)]);
  if (!archive || "redirect" in archive) return archive as Extract<T, { redirect: unknown }> | undefined;
  return {
    ...(archive as Exclude<T, { redirect: unknown }>),
    menu: { ...getMenu(index), postCount: index.length }
  };
};

export const loadBlogPage = (page: string | undefined, tokens?: PreviewTokens) =>
  withMenu(
    loadArchive(page, "/blog", async (window) => {
      const { blogEntry, ...list } = await getBlogArchivePage(window, tokens);
      return blogEntry && { entry: blogEntry, ...list };
    }),
    withCategories,
    tokens
  );

export const loadCategoryPage = (slug: string, page: string | undefined, tokens?: PreviewTokens) =>
  withMenu(
    loadArchive(page, `/blog/c/${slug}`, async (window) => {
      const found = await getBlogCategoryPage({ slug, ...window }, tokens);
      if (!found?.categoryEntry) return undefined;
      const { categoryEntry: entry, ...list } = found;
      return { entry, ...list };
    }),
    withCategories,
    tokens
  );

export const loadTopicPage = (slug: string, page: string | undefined, tokens?: PreviewTokens) =>
  withMenu(
    loadArchive(page, `/blog/t/${slug}`, async (window) => {
      const found = await getBlogTopicPage({ slug, ...window }, tokens);
      if (!found?.topicEntry) return undefined;
      const { topicEntry: entry, ...list } = found;
      return { entry, ...list };
    }),
    withTags(slug),
    tokens
  );
