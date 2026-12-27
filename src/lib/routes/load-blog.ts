import { getBlogCategories } from "#lib/content/blog.js";
import type { PreviewTokens } from "#lib/graphql/client.server.js";
import {
  getBlogArchivePage,
  getBlogCategoryPage,
  getBlogIndex,
  getBlogTopicPage
} from "#lib/graphql/cms-content.js";
import { loadArchive } from "./load-archive.js";

/** What every list of posts needs beside its own posts: the menu with all categories. */
const loadMenu = async (tokens?: PreviewTokens) => {
  const index = await getBlogIndex(tokens);
  return { categories: getBlogCategories(index), postCount: index.length };
};

/** Runs a list and the menu side by side. */
const withMenu = async <T extends object>(list: Promise<T | undefined>, tokens?: PreviewTokens) => {
  const [archive, menu] = await Promise.all([list, loadMenu(tokens)]);
  if (!archive || "redirect" in archive) return archive as Extract<T, { redirect: unknown }> | undefined;
  return { ...(archive as Exclude<T, { redirect: unknown }>), menu };
};

export const loadBlogPage = (page: string | undefined, tokens?: PreviewTokens) =>
  withMenu(
    loadArchive(page, "/blog", async (window) => {
      const { blogEntry, ...list } = await getBlogArchivePage(window, tokens);
      return blogEntry && { entry: blogEntry, ...list };
    }),
    tokens
  );

export const loadCategoryPage = (slug: string, page: string | undefined, tokens?: PreviewTokens) =>
  withMenu(
    loadArchive(page, `/blog/c/${slug}`, async (window) => {
      const { categoryEntry, ...list } = await getBlogCategoryPage({ slug, ...window }, tokens);
      return categoryEntry && { entry: categoryEntry, ...list };
    }),
    tokens
  );

export const loadTopicPage = (slug: string, page: string | undefined, tokens?: PreviewTokens) =>
  withMenu(
    loadArchive(page, `/blog/t/${slug}`, async (window) => {
      const { topicEntry, ...list } = await getBlogTopicPage({ slug, ...window }, tokens);
      return topicEntry && { entry: topicEntry, ...list };
    }),
    tokens
  );
