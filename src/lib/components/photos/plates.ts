/**
 * Photo-book layout rules for the photos section.
 *
 * Gallery: images keep their own proportions. Landscapes become wide plates,
 * consecutive uprights are paired on one spread, a lone upright sits as a
 * single half-page plate. Alignment alternates so the rhythm never repeats
 * side-by-side.
 */

/** Card crop for a photo plate; `natural` keeps the photo's own proportions (no crop). */
export type PlateAspect = "natural" | "cinema" | "landscape" | "portrait" | "square";

export type GalleryImageShape = { width?: number | null; height?: number | null } | null | undefined;

export const isUpright = (image: GalleryImageShape): boolean => {
  const width = image?.width ?? 0;
  const height = image?.height ?? 0;
  if (width <= 0 || height <= 0) return false;
  return width / height < 1.1;
};

/** Folio-style zero padding: 7 → "07". */
export const toFolio = (value: number): string => String(value).padStart(2, "0");
