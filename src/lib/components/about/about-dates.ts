/**
 * Year helpers for the About itinerary. Craft returns dates through
 * `@formatDateTime(format: "short")`, whose shape depends on the site locale
 * (`6/27/24`, `27.06.2024`, ISO …), so only the year is read, and read defensively.
 */

/** Four-digit year from a Craft date value, or `undefined` if none can be read. */
export const toYear = (value: unknown): string | undefined => {
  if (value == null || value === "") return undefined;

  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? undefined : String(value.getFullYear());
  }

  if (typeof value === "number") {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? undefined : String(date.getFullYear());
  }

  if (typeof value !== "string") return undefined;

  const fourDigits = value.match(/\b(1[89]\d{2}|2\d{3})\b/);
  if (fourDigits) return fourDigits[1];

  // Locale short formats with a two-digit year at the end: 6/27/24, 27.06.24
  const twoDigits = value.trim().match(/^\d{1,2}[./-]\d{1,2}[./-](\d{2})$/);
  if (twoDigits) {
    const short = Number(twoDigits[1]);
    return String(short < 50 ? 2000 + short : 1900 + short);
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : String(date.getFullYear());
};

export type YearSpan = {
  /** Visible label, e.g. `2016 – 2019`, `2021 – today`, `2020`. */
  label: string;
  /** Spoken label, e.g. `2016 to 2019`. */
  spoken: string;
};

/** Itinerary span between two Craft dates. `current` wins over `end`. */
export const toYearSpan = (start: unknown, end: unknown, current = false): YearSpan | undefined => {
  const from = toYear(start);
  const to = current ? "today" : toYear(end);

  if (!from && !to) return undefined;
  if (!from) return { label: to as string, spoken: `until ${to}` };
  if (!to) return { label: from, spoken: `since ${from}` };
  if (from === to) return { label: from, spoken: from };

  return { label: `${from} – ${to}`, spoken: `${from} to ${to}` };
};
