import type { WorkEntry } from "#lib/types/content.js";
import { formatDate } from "#lib/utils/date.js";

/** Zero-padded plate / folio number, as printed in a book ("07"). */
export const formatPlateNumber = (value: number): string => String(Math.max(0, Math.trunc(value))).padStart(2, "0");

/** Four-digit year of a Craft `postDate`, or `undefined` when it cannot be parsed. */
export const getWorkYear = (postDate: unknown): string | undefined => formatDate(postDate, "YYYY");

/** Position (1-based) of a project in the archive order, used as its plate number. */
export const findPlateNumber = (entries: { id?: string | null }[] | undefined, id: string | undefined) => {
  if (!entries?.length || !id) return undefined;
  const index = entries.findIndex((entry) => entry?.id === id);
  return index === -1 ? undefined : { number: index + 1, total: entries.length };
};

export type WorkMetaItem = { label: string; value: string; datetime?: string };

type TitledList = ({ title?: string | null } | null | undefined)[] | null | undefined;

const firstTitle = (list: TitledList) => list?.find((item) => item?.title)?.title?.trim() || undefined;

const allTitles = (list: TitledList) =>
  (list ?? []).map((item) => item?.title?.trim()).filter((title): title is string => Boolean(title));

/** The recipe-card meta row: client, agency, category, year (only what the CMS actually has). */
export const getWorkMeta = (
  entry: Pick<WorkEntry, "client" | "agency" | "workType" | "postDate"> | undefined
): WorkMetaItem[] => {
  if (!entry) return [];
  const items: WorkMetaItem[] = [];
  const client = firstTitle(entry.client);
  const agency = firstTitle(entry.agency);
  const category = firstTitle(entry.workType);
  const year = getWorkYear(entry.postDate);

  if (client) items.push({ label: "Client", value: client });
  if (agency) items.push({ label: "Agency", value: agency });
  if (category) items.push({ label: "Category", value: category });
  if (year) items.push({ label: "Year", value: year, datetime: year });
  return items;
};

/** Work areas ("ingredients") as plain titles. */
export const getWorkAreas = (entry: Pick<WorkEntry, "workAreas"> | undefined): string[] => allTitles(entry?.workAreas);

/** Valid CSS hex colours from the project's palette table, de-duplicated. */
export const getWorkPalette = (entry: Pick<WorkEntry, "colors"> | undefined): string[] => {
  const colours = (entry?.colors ?? [])
    .map((row) => row?.color?.trim())
    .filter((colour): colour is string =>
      Boolean(colour && /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(colour))
    );
  return [...new Set(colours.map((colour) => colour.toUpperCase()))];
};

/** Strip markup from a CMS string that should render as plain text. */
export const toPlainText = (value: string | null | undefined): string | undefined => {
  const text = value
    ?.replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text || undefined;
};

/** Host name for a project link label ("example.com"), falling back to the raw value. */
export const getLinkHost = (url: string | null | undefined): string | undefined => {
  if (!url) return undefined;
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
};
