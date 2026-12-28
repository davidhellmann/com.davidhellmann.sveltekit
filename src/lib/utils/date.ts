/*
 * Craft sends dates as UTC, for example "11/30/2024, 11:00 PM". That is midnight of 1 December in Linz,
 * so every date is read as UTC and shown in the time of Linz.
 */
const TIME_ZONE = "Europe/Vienna";

const formats = {
  /** 7 May 2021 */
  day: { day: "numeric", month: "long", year: "numeric" },
  /** 7 May 2021, September becomes Sept */
  date: { day: "numeric", month: "short", year: "numeric" },
  /** 7 May */
  dayMonth: { day: "numeric", month: "short" },
  /** May 2021 */
  monthYear: { month: "long", year: "numeric" },
  /** May */
  month: { month: "long" },
  /** 2021 */
  year: { year: "numeric" }
} as const satisfies Record<string, Intl.DateTimeFormatOptions>;

export type DateFormat = keyof typeof formats;

const formatters = Object.fromEntries(
  Object.entries(formats).map(([name, options]) => [
    name,
    new Intl.DateTimeFormat("en-GB", { ...options, timeZone: TIME_ZONE })
  ])
) as Record<DateFormat, Intl.DateTimeFormat>;

/** Sweden writes its dates as ISO 8601. */
const isoDay = new Intl.DateTimeFormat("sv-SE", { timeZone: TIME_ZONE });

export const toDate = (value: unknown): Date | undefined => {
  if (value == null || value === "") return undefined;

  const isCraftDate = typeof value === "string" && /^\d{1,2}\/\d{1,2}\/\d{4}, /.test(value);
  const date = value instanceof Date ? value : new Date(isCraftDate ? `${value} UTC` : (value as string | number));
  return Number.isNaN(date.getTime()) ? undefined : date;
};

export const formatDate = (value: unknown, format: DateFormat = "day"): string | undefined => {
  const date = toDate(value);
  return date && formatters[format].format(date);
};

/** For the `datetime` attribute. */
export const toIsoDate = (value: unknown): string | undefined => toDate(value)?.toISOString();

/** The day in Linz for machines, 2021-05-07. */
export const toIsoDay = (value: unknown): string | undefined => {
  const date = toDate(value);
  return date && isoDay.format(date);
};
