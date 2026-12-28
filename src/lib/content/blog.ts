import type { BlogCardEntry, BlogIndexEntry, ImageAsset } from "#lib/types/content.js";
import { formatDate, toDate } from "#lib/utils/date.js";
import { getImages } from "./images.js";

export type BlogCategory = { title: string; href: string; count: number; since?: string };

/** Counts the posts per category, the largest first. The index is sorted from new to old. */
export const getBlogCategories = (index: readonly BlogIndexEntry[]): BlogCategory[] => {
  const categories = new Map<string, BlogCategory>();

  for (const { category, postDate } of index) {
    const { slug, title } = category?.[0] ?? {};
    if (!slug || !title) continue;

    const entry = categories.get(slug) ?? { title, href: `/blog/c/${slug}`, count: 0 };
    entry.count += 1;
    entry.since = formatDate(postDate, "year");
    categories.set(slug, entry);
  }

  return [...categories.values()].toSorted((a, b) => b.count - a.count);
};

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
