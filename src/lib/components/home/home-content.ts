import { jp } from "#lib/data/japanese.js";

/** Pure helpers for the home "book cover + itinerary" so the layout logic stays testable. */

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

/** Book-style folio: zero-padded to two digits. */
export const formatFolio = (value: number) => String(Math.max(0, Math.trunc(value))).padStart(2, "0");

export const pluralize = (count: number, singular: string, plural = `${singular}s`) =>
  `${count} ${count === 1 ? singular : plural}`;

export type ChapterKey = "work" | "blog" | "photos" | "about";

export type HomeChapter = {
  key: ChapterKey;
  number: number;
  title: string;
  href: "/work" | "/blog" | "/photos" | "/about";
  jp: string;
  description: string;
  /** Zero-padded folio shown after the leader line. */
  folio: string;
  /** Spoken version of the folio, e.g. "12 projects". */
  folioLabel: string;
};

export type HomeCounts = { work: number; blog: number; photos: number };

export const buildChapters = (counts: HomeCounts): HomeChapter[] => [
  {
    key: "work",
    number: 1,
    title: "Work",
    href: "/work",
    jp: jp.work,
    description: "Client and side projects, written up like recipes: the ingredients, the process, the result.",
    folio: formatFolio(counts.work),
    folioLabel: pluralize(counts.work, "project")
  },
  {
    key: "blog",
    number: 2,
    title: "Blog",
    href: "/blog",
    jp: jp.blog,
    description: "Diary entries from the workbench: notes, how-tos and opinions on design and code.",
    folio: formatFolio(counts.blog),
    folioLabel: pluralize(counts.blog, "diary entry", "diary entries")
  },
  {
    key: "photos",
    number: 3,
    title: "Photos",
    href: "/photos",
    jp: jp.photos,
    description: "Photographs from walks and travels, printed as plates on white paper.",
    folio: formatFolio(counts.photos),
    folioLabel: pluralize(counts.photos, "photo set")
  },
  {
    key: "about",
    number: 4,
    title: "About",
    href: "/about",
    jp: jp.about,
    description: "Who keeps this diary, the tools on the desk, and the places I have worked so far.",
    folio: formatFolio(1),
    folioLabel: "1 page"
  }
];

/** "With 24 projects, 80 diary entries & 31 photo sets" — only the non-zero parts. */
export const buildCoverBlurb = (counts: HomeCounts) => {
  const parts = [
    counts.work > 0 ? pluralize(counts.work, "project") : undefined,
    counts.blog > 0 ? pluralize(counts.blog, "diary entry", "diary entries") : undefined,
    counts.photos > 0 ? pluralize(counts.photos, "photo set") : undefined
  ].filter((part): part is string => Boolean(part));

  if (parts.length === 0) return undefined;
  if (parts.length === 1) return `With ${parts[0]}`;
  return `With ${parts.slice(0, -1).join(", ")} & ${parts.at(-1)}`;
};
