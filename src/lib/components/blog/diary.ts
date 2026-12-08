/**
 * Pure helpers for the blog "diary": year grouping, folio dates, title cleanup.
 *
 * Dates are formatted in one fixed time zone so server and client render the
 * same day (a post at 00:30 in Vienna must not become "yesterday" in UTC).
 */
const DIARY_TIME_ZONE = "Europe/Vienna";

const partsFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: DIARY_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit"
});

const monthFormatter = new Intl.DateTimeFormat("en-GB", { timeZone: DIARY_TIME_ZONE, month: "short" });

const longFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: DIARY_TIME_ZONE,
  day: "numeric",
  month: "long",
  year: "numeric"
});

export const UNDATED = "Undated";

/** Craft's `@formatDateTime(format: "short")`: site-local wall time, e.g. `12/30/2021, 11:56 PM`. */
const CRAFT_SHORT_DATE = /^(\d{1,2})\/(\d{1,2})\/(\d{4}),?\s+(\d{1,2}):(\d{2})\s*([AP]M)$/i;

const offsetFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: DIARY_TIME_ZONE,
  hourCycle: "h23",
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "numeric",
  minute: "numeric"
});

/** Milliseconds the diary time zone is ahead of UTC at `instant`. */
const zoneOffset = (instant: number) => {
  const p = Object.fromEntries(offsetFormatter.formatToParts(instant).map((part) => [part.type, Number(part.value)]));
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - Math.floor(instant / 60_000) * 60_000;
};

/**
 * Wall time in the diary time zone → instant. Parsed by hand so it is the same in
 * every JS engine and never depends on the server's or visitor's own time zone.
 */
const fromDiaryWallTime = (match: RegExpMatchArray) => {
  const [, month, day, year, hour, minute, meridiem] = match;
  const hour24 = (Number(hour) % 12) + (meridiem.toUpperCase() === "PM" ? 12 : 0);
  const asUtc = Date.UTC(Number(year), Number(month) - 1, Number(day), hour24, Number(minute));
  const guess = asUtc - zoneOffset(asUtc);
  return new Date(asUtc - zoneOffset(guess));
};

export const parsePostDate = (value: unknown): Date | undefined => {
  if (value == null || value === "") return undefined;
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? undefined : value;
  const craftShort = typeof value === "string" ? value.trim().match(CRAFT_SHORT_DATE) : null;
  const date = craftShort ? fromDiaryWallTime(craftShort) : new Date(value as string | number);
  return Number.isNaN(date.getTime()) ? undefined : date;
};

const getParts = (date: Date) => {
  const parts = Object.fromEntries(partsFormatter.formatToParts(date).map((part) => [part.type, part.value]));
  return { year: parts.year ?? "", month: parts.month ?? "", day: parts.day ?? "" };
};

export type FolioDate = {
  /** ISO calendar date for `<time datetime>`, e.g. `2026-12-08` */
  iso: string;
  year: string;
  /** zero-padded day, e.g. `08` */
  day: string;
  /** zero-padded month number, e.g. `12` */
  month: string;
  /** short month name, e.g. `Dec` */
  monthName: string;
  /** e.g. `8 December 2026` */
  long: string;
};

export const toFolioDate = (value: unknown): FolioDate | undefined => {
  const date = parsePostDate(value);
  if (!date) return undefined;
  const { year, month, day } = getParts(date);
  return {
    iso: `${year}-${month}-${day}`,
    year,
    day,
    month,
    monthName: monthFormatter.format(date),
    long: longFormatter.format(date)
  };
};

export type YearGroup<T> = { year: string; entries: T[] };

/**
 * Group entries (already sorted newest first) into consecutive year groups,
 * keeping the original order. Entries without a valid date land in "Undated".
 */
export const groupByYear = <T extends { postDate?: unknown }>(entries: readonly T[]): YearGroup<T>[] => {
  const groups: YearGroup<T>[] = [];
  for (const entry of entries) {
    const year = toFolioDate(entry.postDate)?.year ?? UNDATED;
    const last = groups.at(-1);
    if (last?.year === year) {
      last.entries.push(entry);
    } else {
      groups.push({ year, entries: [entry] });
    }
  }
  return groups;
};

/** Zero-padded page/folio number: 7 → "07". */
export const toFolio = (value: number): string => String(value).padStart(2, "0");

/** CMS titles use `$` as a manual line break; flatten it for one-line use. */
export const cleanTitle = (title: string | undefined | null): string =>
  (title ?? "")
    .split("$")
    .map((part) => part.trim())
    .filter(Boolean)
    .join(" ");

/** Short titles read well in brush caps; long ones stay in heavy Figtree. */
export const isShortTitle = (title: string, max = 30): boolean => title.length <= max;

const WORDS_PER_MINUTE = 220;

const countWords = (html: string | undefined | null): number => {
  if (!html) return 0;
  const text = html
    .replace(/<[^>]*>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .trim();
  return text ? text.split(/\s+/).length : 0;
};

type ReadableBlock =
  | {
      __typename?: string;
      richText?: string | null;
      quote?: string | null;
      codeSnippet?: { value?: string | null } | null;
    }
  | Record<PropertyKey, never>
  | null
  | undefined;

/** Rough reading time in minutes for a content builder (text, quotes, code). Never below 1. */
export const estimateReadingMinutes = (blocks: readonly ReadableBlock[] | null | undefined): number => {
  const words = (blocks ?? []).reduce((total, block) => {
    if (!block) return total;
    const readable = block as Exclude<ReadableBlock, Record<PropertyKey, never> | null | undefined>;
    return (
      total +
      countWords(readable.richText) +
      countWords(readable.quote) +
      // code is read slower: count it double
      countWords(readable.codeSnippet?.value) * 2
    );
  }, 0);
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
};
