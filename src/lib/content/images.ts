import type { ImageAsset } from "#lib/types/content.js";

type MaybeImage = Pick<ImageAsset, "url"> | null | undefined;

/** The images of a Craft field without the empty items that deleted files leave behind. */
export const getImages = (assets: readonly MaybeImage[] | null | undefined): ImageAsset[] =>
  (assets ?? []).filter((asset) => Boolean(asset?.url)) as ImageAsset[];
