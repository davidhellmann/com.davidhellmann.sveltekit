const EXIF_KEYS = [
  "focalLength",
  "lensMake",
  "lensModel",
  "cameraMake",
  "cameraModel",
  "iso",
  "aperture",
  "focalLengthFilm",
  "shutterSpeed",
  "dateTime",
  "dateTimeOriginal"
] as const;

export type ExifKey = (typeof EXIF_KEYS)[number];
export type ExifData = Partial<Record<ExifKey, string>>;

/** Parse the CMS `exif` JSON string. Invalid or empty input yields `undefined`, never a throw. */
export const parseExif = (raw: unknown): ExifData | undefined => {
  if (typeof raw !== "string" || !raw.trim()) return undefined;

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return undefined;
  }

  if (!parsed || typeof parsed !== "object") return undefined;

  const source = parsed as Record<string, unknown>;
  const data: ExifData = {};

  for (const key of EXIF_KEYS) {
    const value = source[key];
    if (typeof value === "string" && value.trim()) data[key] = value.trim();
    else if (typeof value === "number" && Number.isFinite(value)) data[key] = String(value);
  }

  return Object.keys(data).length > 0 ? data : undefined;
};

/** Exposure settings in reading order: focal length, aperture, shutter, ISO. */
export const getExifSettings = (exif?: ExifData): string[] =>
  [exif?.focalLength, exif?.aperture, exif?.shutterSpeed, exif?.iso ? `ISO ${exif.iso}` : undefined].filter(
    (value): value is string => Boolean(value)
  );

/** Camera body; fixed-lens cameras (lens name contains the model) get their make as prefix. */
export const getCameraLabel = (exif?: ExifData): string | undefined => {
  if (!exif?.cameraModel) return undefined;
  if (exif.cameraMake && exif.lensModel?.includes(exif.cameraModel)) {
    return `${exif.cameraMake} ${exif.cameraModel}`;
  }
  return exif.cameraModel;
};
