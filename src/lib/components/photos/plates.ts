/**
 * Photo-book layout rules for the photos section.
 *
 * Archive: collections cycle through a six-beat rhythm of plate sizes, like the
 * page turns of a photo book (a large feature opener, a pair of half pages, a wide
 * plate with a small companion, a centred inset).
 *
 * Gallery: images keep their own proportions. Landscapes become wide plates,
 * consecutive uprights are paired on one spread, a lone upright sits as a
 * single half-page plate. Alignment alternates so the rhythm never repeats
 * side-by-side.
 */

export type ArchivePlateRole = "feature" | "half-start" | "half-end" | "wide" | "small" | "inset";
export type PlateAspect = "cinema" | "landscape" | "portrait" | "square";

export type ArchivePlate = {
  role: ArchivePlateRole;
  aspect: PlateAspect;
  sizes: string;
};

const ARCHIVE_RHYTHM: ArchivePlate[] = [
  {
    role: "feature",
    aspect: "landscape",
    sizes: "(min-width: 1700px) 1280px, (min-width: 64rem) 80vw, 94vw"
  },
  {
    role: "half-start",
    aspect: "portrait",
    sizes: "(min-width: 1700px) 768px, (min-width: 48rem) 48vw, 82vw"
  },
  {
    role: "half-end",
    aspect: "portrait",
    sizes: "(min-width: 1700px) 640px, (min-width: 48rem) 40vw, 82vw"
  },
  {
    role: "wide",
    aspect: "landscape",
    sizes: "(min-width: 1700px) 1024px, (min-width: 48rem) 64vw, 94vw"
  },
  {
    role: "small",
    aspect: "square",
    sizes: "(min-width: 1700px) 384px, (min-width: 48rem) 24vw, 64vw"
  },
  {
    role: "inset",
    aspect: "square",
    sizes: "(min-width: 1700px) 768px, (min-width: 48rem) 48vw, 82vw"
  }
];

export const getArchivePlate = (index: number): ArchivePlate =>
  ARCHIVE_RHYTHM[((index % ARCHIVE_RHYTHM.length) + ARCHIVE_RHYTHM.length) % ARCHIVE_RHYTHM.length];

export type GalleryImageShape = { width?: number | null; height?: number | null } | null | undefined;

export type GallerySpread = {
  kind: "wide" | "single" | "pair";
  /** wide: full / start / end; single: start / end; pair: side of the larger plate. */
  align: "full" | "start" | "end";
  /** Indexes into the original image array, in reading order. */
  items: number[];
};

/** Portrait or (near) square. Unknown dimensions count as landscape. */
export const isUpright = (image: GalleryImageShape): boolean => {
  const width = image?.width ?? 0;
  const height = image?.height ?? 0;
  if (width <= 0 || height <= 0) return false;
  return width / height < 1.1;
};

const WIDE_ALIGN: GallerySpread["align"][] = ["full", "end", "start"];

export const layoutGallery = (images: GalleryImageShape[]): GallerySpread[] => {
  const spreads: GallerySpread[] = [];
  let wideCount = 0;
  let singleCount = 0;
  let pairCount = 0;
  let index = 0;

  while (index < images.length) {
    if (isUpright(images[index])) {
      if (index + 1 < images.length && isUpright(images[index + 1])) {
        spreads.push({ kind: "pair", align: pairCount++ % 2 === 0 ? "start" : "end", items: [index, index + 1] });
        index += 2;
      } else {
        spreads.push({ kind: "single", align: singleCount++ % 2 === 0 ? "start" : "end", items: [index] });
        index += 1;
      }
    } else {
      spreads.push({ kind: "wide", align: WIDE_ALIGN[wideCount++ % WIDE_ALIGN.length], items: [index] });
      index += 1;
    }
  }

  return spreads;
};

/** Responsive `sizes` for a gallery plate, matching the grid spans in LightboxPhotos. */
export const getGallerySizes = (spread: GallerySpread, position: number): string => {
  if (spread.kind === "wide") {
    return spread.align === "full"
      ? "(min-width: 1700px) 1536px, 94vw"
      : "(min-width: 1700px) 1152px, (min-width: 48rem) 72vw, 94vw";
  }

  const isLarge = spread.kind === "pair" && (spread.align === "start" ? position === 0 : position === 1);
  return isLarge
    ? "(min-width: 1700px) 768px, (min-width: 48rem) 48vw, 80vw"
    : "(min-width: 1700px) 640px, (min-width: 48rem) 40vw, 80vw";
};

/** Folio-style zero padding: 7 → "07". */
export const toFolio = (value: number): string => String(value).padStart(2, "0");
