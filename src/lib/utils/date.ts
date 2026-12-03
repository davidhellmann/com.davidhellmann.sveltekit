export type DateFormat = "DD. MMM YYYY" | "MM/YYYY" | "YYYY";

const longDateFormatter = new Intl.DateTimeFormat("de-DE", {
  day: "2-digit",
  month: "short",
  year: "numeric"
});

const monthYearFormatter = new Intl.DateTimeFormat("en-GB", {
  month: "2-digit",
  year: "numeric"
});

const yearFormatter = new Intl.DateTimeFormat("de-DE", {
  year: "numeric"
});

export const toDateTimeString = (value: unknown): string | undefined => {
  if (typeof value === "string") {
    return value;
  }

  if (value instanceof Date) {
    return value.toISOString();
  }

  if (typeof value === "number") {
    return new Date(value).toISOString();
  }

  return undefined;
};

export const formatDate = (value: unknown, format: DateFormat | (string & {}) = "DD. MMM YYYY"): string | undefined => {
  if (value == null || value === "") {
    return undefined;
  }

  const date = value instanceof Date ? value : new Date(value as string | number);
  if (Number.isNaN(date.getTime())) {
    return undefined;
  }

  if (format === "YYYY") {
    return yearFormatter.format(date);
  }

  if (format === "MM/YYYY") {
    return monthYearFormatter.format(date);
  }

  return longDateFormatter.format(date);
};
