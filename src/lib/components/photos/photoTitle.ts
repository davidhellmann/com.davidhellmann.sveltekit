export type PhotoTitle = {
  /** The collection title without the trailing parenthetical. */
  title: string;
  /** The parenthetical part of a CMS title, e.g. "Tokyo (spring 2024)" → "spring 2024". */
  note?: string;
};

/**
 * Photo collection titles in the CMS often carry a parenthetical suffix.
 * The plates show the main title in print and the suffix as a handwritten aside.
 */
export const splitPhotoTitle = (raw?: string | null): PhotoTitle => {
  const value = raw?.trim() ?? "";
  const splitAt = value.indexOf(" (");

  if (splitAt <= 0) {
    return { title: value };
  }

  const title = value.slice(0, splitAt).trim();
  const note = value
    .slice(splitAt + 2)
    .replace(/\)\s*$/, "")
    .trim();

  return note ? { title, note } : { title };
};
