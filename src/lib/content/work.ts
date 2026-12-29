import { parse } from "node-html-parser";
import type { ImageAsset, WorkCardEntry, WorkSingleEntry, WorkTeaserEntry } from "#lib/types/content.js";
import { formatDate } from "#lib/utils/date.js";
import { cleanHtml } from "./blocks.js";
import { getName, getNames, getTitle } from "./entry.js";
import { getImages } from "./images.js";

const DIRECT = "For clients directly";
const SIDE = "On the side";

export const getYear = (entry: Pick<WorkCardEntry, "postDate">) => formatDate(entry.postDate, "year");

/** The facts of a project, from a teaser up to the whole entry. */
export const readWork = (entry: WorkTeaserEntry & Partial<Pick<WorkCardEntry, "workType" | "workAreas">>) => ({
  title: getTitle(entry),
  year: getYear(entry),
  client: getName(entry.client),
  agency: getName(entry.agency),
  type: getName(entry.workType),
  areas: getNames(entry.workAreas)
});

export const isSideProject = ({ workType }: Pick<WorkCardEntry, "workType">) => getName(workType) === "Side Project";

/** Who a project was for: the client, or the company itself where David was part of the team. */
export const getClientName = (entry: Pick<WorkTeaserEntry, "client" | "agency">) => {
  const agency = getName(entry.agency);
  return getName(entry.client) ?? (agency && `at ${agency}`);
};

const getGroupName = (entry: WorkCardEntry) => {
  if (isSideProject(entry)) return SIDE;
  const agency = getName(entry.agency);
  return getName(entry.client) && agency ? `At ${agency}` : DIRECT;
};

export const getYearRange = (entries: readonly WorkCardEntry[], separator = " – ") => {
  const years = entries.map(getYear).sort();
  return [...new Set([years[0], years.at(-1)])].join(separator);
};

/** Projects made at a company, as it is called in the career list. */
export const getWorkAt = (entries: readonly WorkCardEntry[], company: string | undefined) =>
  company ? entries.filter(({ agency }) => getName(agency) === company) : [];

export interface WorkGroup {
  name: string;
  years: string;
  entries: WorkCardEntry[];
}

/** Sorts projects by the place where they were made. The entries come newest first, so the group with the latest project leads. */
export function groupWork(entries: readonly WorkCardEntry[]): WorkGroup[] {
  return [...Map.groupBy(entries, getGroupName)].map(([name, group]) => ({
    name,
    years: getYearRange(group),
    entries: group
  }));
}

/** The screenshots of a project. The preview picture only stands in when there are no pages. */
export function getScreens({
  image,
  images,
  imagesMobile
}: Pick<WorkSingleEntry, "image" | "images" | "imagesMobile">) {
  const pages = getImages(images);
  return { pages: pages.length ? pages : getImages(image), phones: getImages(imagesMobile) };
}

/** The first paragraph introduces the story and stands larger than the rest. */
export function splitStory(html: string | null | undefined) {
  const paragraphs = parse(cleanHtml(html) ?? "")
    .childNodes.map(String)
    .filter((part) => part.trim());
  const [intro, ...rest] = paragraphs;
  return { intro, rest: rest.join("") };
}

export interface WallTile {
  /** Position in the list of pages. */
  index: number;
  image: ImageAsset;
}

/* The columns of the wall start at different heights, given in column widths. */
const STARTS = [0, 0.3, 0.1];
const GAP = 0.08;

/** The first row keeps its order from left to right, then every page goes into the column that is shortest. */
export function toWall(images: readonly ImageAsset[]): WallTile[][] {
  const heights = STARTS.slice(0, images.length);
  const columns = heights.map((): WallTile[] => []);

  images.forEach((image, index) => {
    const column = index < columns.length ? index : heights.indexOf(Math.min(...heights));
    columns[column]?.push({ index, image });
    heights[column] = (heights[column] ?? 0) + (image.height ?? 1) / (image.width ?? 1) + GAP;
  });
  return columns;
}
