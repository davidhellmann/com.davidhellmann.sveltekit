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

export const isUpright = (image: GalleryImageShape): boolean => {
  const width = image?.width ?? 0;
  const height = image?.height ?? 0;
  if (width <= 0 || height <= 0) return false;
  return width / height < 1.1;
};

/** Folio-style zero padding: 7 → "07". */
export const toFolio = (value: number): string => String(value).padStart(2, "0");
