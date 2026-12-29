import type { ImageAsset } from "#lib/types/content.js";

/** Any asset. Only pictures bring EXIF data along. */
type WithExif = { exif?: string } | { id?: string } | null | undefined;

export type PhotoData = {
  camera?: string;
  lens?: string;
  focal?: string;
  aperture?: string;
  shutter?: string;
  iso?: string;
};

/** Titles carry the date for the file system, for example "Vockla (2026-11-14)". The page shows it separately. */
export const getGalleryTitle = (title = ""): string =>
  title
    .replace(/\s*\(\d{4}-\d{2}-\d{2}\)$/, "")
    .replace(/^\d{4}-\d{2}-\d{2}-(.+)$/, (_, name: string) => name.replaceAll("-", " "))
    .replace(" - ", " – ");

const makers: Record<string, string> = { "leica camera ag": "Leica", fujifilm: "Fujifilm" };

const getCamera = (make = "", model = "") => {
  // Scans of film name the program that made the file.
  if (!model || make.startsWith("Adobe")) return undefined;
  const [first = "", ...rest] = model.split(" ");
  const maker = makers[make.toLowerCase()];
  if (maker && first.toLowerCase() !== maker.toLowerCase()) return `${maker} ${model}`;
  return [first.charAt(0) + first.slice(1).toLowerCase(), ...rest].join(" ");
};

const withSpace = (value: string | undefined, unit: string) => value?.replace(new RegExp(`\\s*${unit}$`), ` ${unit}`);

export const readExif = (image: WithExif): PhotoData => {
  if (!image || !("exif" in image) || !image.exif) return {};

  try {
    const exif = JSON.parse(image.exif);
    return {
      camera: getCamera(exif.cameraMake, exif.cameraModel),
      // Cameras with a fixed lens repeat their own name here and have no maker for it.
      lens: exif.lensMake ? exif.lensModel?.replace(/\s+\.$/, ".").trim() : undefined,
      focal: withSpace(exif.focalLength || undefined, "mm"),
      aperture: exif.aperture || undefined,
      shutter: withSpace(exif.shutterSpeed || undefined, "s"),
      iso: exif.iso ? String(exif.iso) : undefined
    };
  } catch {
    return {};
  }
};

/** Cameras and lenses of a gallery, the one with the most photos first. */
export const getGear = (images: readonly WithExif[]) => {
  const count = (key: "camera" | "lens") => {
    const names = new Map<string, number>();
    for (const image of images) {
      const name = readExif(image)[key];
      if (name) names.set(name, (names.get(name) ?? 0) + 1);
    }
    return [...names].toSorted((a, b) => b[1] - a[1]).map(([name]) => name);
  };

  return { cameras: count("camera"), lenses: count("lens") };
};

type Tile = {
  column: number;
  /** How many photos stand above it. */
  index: number;
  /** Photos in this column. */
  count: number;
  /** Share of the column that belongs to the photo, and the share above it. */
  share: number;
  offset: number;
};

export type Masonry = {
  tiles: Tile[];
  /** Average height of the columns in column widths, without the gaps. */
  height: number;
  rows: number;
};

const TAIL = 9;

/**
 * Puts every photo into the shortest column. The last nine are spread so that all columns end almost level, and the
 * small rest is cropped away. The result only holds proportions, the pixels come from the style sheet.
 */
export const toMasonry = (images: readonly Pick<ImageAsset, "width" | "height">[], columns: number): Masonry => {
  const ratios = images.map(({ width, height }) => (height || 1) / (width || 1));
  const heights = Array<number>(columns).fill(0);
  const tail = Math.min(TAIL, ratios.length);
  const placed = ratios.slice(0, ratios.length - tail).map((ratio) => {
    const column = heights.indexOf(Math.min(...heights));
    heights[column] = (heights[column] ?? 0) + ratio;
    return column;
  });
  const rest = ratios.slice(ratios.length - tail);

  let best: number[] = [];
  let smallest = Infinity;
  for (let plan = 0; plan < columns ** tail; plan++) {
    const ends = [...heights];
    const choice = rest.map((ratio, i) => {
      const column = Math.floor(plan / columns ** i) % columns;
      ends[column] = (ends[column] ?? 0) + ratio;
      return column;
    });
    const difference = Math.max(...ends) - Math.min(...ends);
    if (difference < smallest - 0.001) [smallest, best] = [difference, choice];
  }

  const where = [...placed, ...best];
  const total = (column: number) => ratios.reduce((sum, ratio, i) => sum + (where[i] === column ? ratio : 0), 0);
  const totals = heights.map((_, column) => total(column));
  const counts = heights.map((_, column) => where.filter((item) => item === column).length);
  const above = heights.map(() => ({ index: 0, height: 0 }));

  const tiles = where.map((column, i): Tile => {
    const [ratio = 1, all = 1, before = { index: 0, height: 0 }] = [ratios[i], totals[column], above[column]];
    const tile = {
      column,
      index: before.index,
      count: counts[column] ?? 1,
      share: ratio / all,
      offset: before.height / all
    };
    before.index += 1;
    before.height += ratio;
    return tile;
  });

  return { tiles, height: totals.reduce((a, b) => a + b, 0) / columns, rows: images.length / columns };
};
