import type { BlogCardEntry, BlogIndexEntry, ImageAsset } from "#lib/types/content.js";
import { formatDate, toDate } from "#lib/utils/date.js";
import { getImages } from "./images.js";

/** A category or a tag, with the number of its posts and the year of the first one. */
export type BlogTerm = { title: string; href: string; count: number; since?: string };

type Term = { slug?: string | null; title?: string | null } | null | undefined;

/** Counts the posts per term, the largest first. The index is sorted from new to old. */
const countTerms = (
  index: readonly BlogIndexEntry[],
  path: string,
  getTerms: (post: BlogIndexEntry) => readonly Term[] | null | undefined
): BlogTerm[] => {
  const terms = new Map<string, BlogTerm>();

  for (const post of index) {
    for (const term of getTerms(post) ?? []) {
      if (!term?.slug || !term.title) continue;

      const entry = terms.get(term.slug) ?? { title: term.title, href: `${path}/${term.slug}`, count: 0 };
      entry.count += 1;
      entry.since = formatDate(post.postDate, "year");
      terms.set(term.slug, entry);
    }
  }

  return [...terms.values()].toSorted((a, b) => b.count - a.count || a.title.localeCompare(b.title, "en"));
};

/** A post counts for its first category only. */
export const getBlogCategories = (index: readonly BlogIndexEntry[]) =>
  countTerms(index, "/blog/c", ({ category }) => category?.slice(0, 1));

/** There are hundreds of tags, most of them with a single post. The menu shows the frequent ones and the current one. */
const FREQUENT = 5;

export const getBlogTags = (index: readonly BlogIndexEntry[], current?: string) =>
  countTerms(index, "/blog/t", ({ topics }) => topics).filter(
    ({ count, href }) => count >= FREQUENT || href === `/blog/t/${current}`
  );

/** The first three pictures of a post, for the list. */
export const getPostImages = ({
  image,
  previewBlocks
}: Pick<BlogCardEntry, "image" | "previewBlocks">): ImageAsset[] => {
  const images = [
    ...getImages(image),
    ...(previewBlocks ?? []).flatMap((block) => {
      if (block && "image" in block) return getImages(block.image);
      if (block && "images" in block) return getImages(block.images);
      return [];
    })
  ];

  return [...new Map(images.map((item) => [item.id, item])).values()].slice(0, 3);
};

/** Groups a sorted list by a part of its date and keeps the order. */
export const groupByDate = <T extends { postDate?: unknown }>(entries: readonly T[], format: "year" | "month") => {
  const groups: { name: string; entries: T[] }[] = [];

  for (const entry of entries) {
    if (!toDate(entry.postDate)) continue;
    const name = formatDate(entry.postDate, format) ?? "";
    const last = groups.at(-1);
    if (last?.name === name) last.entries.push(entry);
    else groups.push({ name, entries: [entry] });
  }

  return groups;
};
