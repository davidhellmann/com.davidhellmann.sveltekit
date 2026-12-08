import { jp } from "#lib/data/japanese.js";

/** Pure helpers for the home cover and contents so the layout logic stays testable. */

export const COVER_TITLE_FALLBACK = "David$Hellmann";

export type CoverTitle = {
  /** Lines as authored in the CMS (`$` is a line break). */
  lines: string[];
  /**
   * Character count of the longest word (min. 5). The cover title is sized so
   * the longest word always fits its column, and short words never explode.
   */
  fit: number;
};

export const parseCoverTitle = (customTitle?: string | null): CoverTitle => {
  const source = customTitle?.trim() ? customTitle : COVER_TITLE_FALLBACK;
  const lines = source
    .split("$")
    .map((line) => line.trim())
    .filter(Boolean);
  const longestWord = Math.max(0, ...lines.flatMap((line) => line.split(/\s+/)).map((word) => [...word].length));

  return { lines, fit: Math.max(longestWord, 5) };
};

export const pluralize = (count: number, singular: string, plural = `${singular}s`) =>
  `${count} ${count === 1 ? singular : plural}`;

export type ChapterKey = "work" | "blog" | "photos" | "about";

export type HomeChapter = {
  key: ChapterKey;
  title: string;
  href: "/work" | "/blog" | "/photos" | "/about";
  jp: string;
  description: string;
  /** What the chapter holds, in words ("12 projects"). Omitted for About. */
  count?: string;
};

export type HomeCounts = { work: number; blog: number; photos: number };

export const buildChapters = (counts: HomeCounts): HomeChapter[] => [
  {
    key: "work",
    title: "Work",
    href: "/work",
    jp: jp.work,
    description: "Client and side projects, written up like recipes: the ingredients, the process, the result.",
    count: pluralize(counts.work, "project")
  },
  {
    key: "blog",
    title: "Blog",
    href: "/blog",
    jp: jp.blog,
    description: "Notes, how-tos and opinions on design and code.",
    count: pluralize(counts.blog, "article")
  },
  {
    key: "photos",
    title: "Photos",
    href: "/photos",
    jp: jp.photos,
    description: "Photographs, printed as plates on white paper.",
    count: pluralize(counts.photos, "photo set")
  },
  {
    key: "about",
    title: "About",
    href: "/about",
    jp: jp.about,
    description: "Who I am, the tools on my desk, and where I have worked so far."
  }
];

/** "With 24 projects, 80 diary entries & 31 photo sets" — only the non-zero parts. */
export const buildCoverBlurb = (counts: HomeCounts) => {
  const parts = [
    counts.work > 0 ? pluralize(counts.work, "project") : undefined,
    counts.blog > 0 ? pluralize(counts.blog, "article") : undefined,
    counts.photos > 0 ? pluralize(counts.photos, "photo set") : undefined
  ].filter((part): part is string => Boolean(part));

  if (parts.length === 0) return undefined;
  if (parts.length === 1) return `With ${parts[0]}`;
  return `With ${parts.slice(0, -1).join(", ")} & ${parts.at(-1)}`;
};
