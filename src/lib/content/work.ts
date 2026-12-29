import { parse } from "node-html-parser";
import type { ImageAsset, WorkCardEntry, WorkSingleEntry } from "#lib/types/content.js";
import { formatDate } from "#lib/utils/date.js";
import { cleanHtml } from "./blocks.js";
import { getImages } from "./images.js";

type Company = readonly ({ title?: string } | undefined)[] | null | undefined;
type WorkFacts = Pick<WorkCardEntry, "title" | "postDate"> & { client?: Company; agency?: Company };

const DIRECT = "For clients directly";
const SIDE = "On the side";

export const getYear = (entry: Pick<WorkCardEntry, "postDate">) => formatDate(entry.postDate, "year");

/** Who a project was for: the client, or the company itself where David was part of the team. */
export const getClientName = ({ client, agency }: WorkFacts) =>
  client?.[0]?.title ?? (agency?.[0]?.title ? `at ${agency[0].title}` : undefined);

const getGroupName = ({ workType, client, agency }: WorkCardEntry) => {
  if (workType?.[0]?.title === "Side Project") return SIDE;
  return client?.[0]?.title && agency?.[0]?.title ? `At ${agency[0].title}` : DIRECT;
};

export const getYearRange = (entries: readonly WorkCardEntry[], separator = " – ") => {
  const years = entries.map(getYear).sort();
  return [...new Set([years[0], years.at(-1)])].join(separator);
};

/** Projects made at a company, as it is called in the career list. */
export const getWorkAt = (entries: readonly WorkCardEntry[], company: string | undefined) =>
  company ? entries.filter(({ agency }) => agency?.[0]?.title === company) : [];

export interface WorkGroup {
  name: string;
  years: string;
  entries: WorkCardEntry[];
}

/** Sorts projects by the place where they were made. The newest group comes first, own projects last. */
export function groupWork(entries: readonly WorkCardEntry[]): WorkGroup[] {
  const groups = Map.groupBy(entries, getGroupName);
  return [...groups]
    .sort(([a], [b]) => Number(a === SIDE) - Number(b === SIDE))
    .map(([name, group]) => ({ name, years: getYearRange(group), entries: group }));
}

/** Phone screens are narrower than any page of a website. */
const PHONE_WIDTH = 500;

/** Splits the screenshots of a project into pages and phone screens. */
export function getScreens({ image, images }: Pick<WorkSingleEntry, "image" | "images">) {
  const unique = new Map<string, ImageAsset>();
  for (const asset of [...getImages(image), ...getImages(images)]) unique.set(asset.url ?? "", asset);
  const all = [...unique.values()];
  const isPhone = ({ width }: ImageAsset) => (width ?? 0) < PHONE_WIDTH;
  return { pages: all.filter((asset) => !isPhone(asset)), phones: all.filter(isPhone) };
}

/** The file name without folder and ending, the key for everything that is noted per screenshot. */
export const getFileKey = ({ url }: Pick<ImageAsset, "url">) =>
  (url ?? "")
    .split("/")
    .at(-1)
    ?.replace(/\.\w+$/, "") ?? "";

/** The description as one line for the large opening sentence. What is bold in Craft stands in ink, the rest in grey. */
export function getOpening(html: string | null | undefined) {
  const root = parse(cleanHtml(html) ?? "");
  for (const strong of root.querySelectorAll("strong")) strong.replaceWith(`<b>${strong.innerHTML}</b>`);
  for (const paragraph of root.querySelectorAll("p")) paragraph.replaceWith(`${paragraph.innerHTML} `);
  return root.toString().trim() || undefined;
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
const STARTS = [0.1, 0.3, 0];
const GAP = 0.08;

/** Puts every page into the column that is shortest at that moment. */
export function toWall(images: readonly ImageAsset[]): WallTile[][] {
  const heights = STARTS.slice(0, images.length);
  const columns = heights.map((): WallTile[] => []);

  images.forEach((image, index) => {
    const column = heights.indexOf(Math.min(...heights));
    columns[column]?.push({ index, image });
    heights[column] = (heights[column] ?? 0) + (image.height ?? 1) / (image.width ?? 1) + GAP;
  });
  return columns;
}
