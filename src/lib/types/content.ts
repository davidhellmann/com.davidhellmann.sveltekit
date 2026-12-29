import type { NullToUndefined } from "#lib/graphql/client.server.js";
import type {
  AboutEntryFragment,
  BlogCardFragment,
  BlogFeedEntryFragment,
  BlogIndexEntryFragment,
  BlogSingleFragment,
  BlogTeaserFragment,
  ContentBuilderFragment,
  ContentBuilderWorkFragment,
  EntrySeoFragment,
  ImageFragment,
  PhotoCardFragment,
  PhotoSingleFragment,
  PhotoTeaserFragment,
  ProjectCardFragment,
  WorkCardFragment,
  WorkSingleFragment,
  WorkTeaserFragment
} from "#lib/graphql/fragments.js";
import type { ResultOf } from "#lib/graphql/tada.js";

type Unmasked<TFragment> = NullToUndefined<ResultOf<TFragment>>;

export type ContentSeo = Unmasked<typeof EntrySeoFragment>;
export type ContentBlock = Unmasked<typeof ContentBuilderFragment> | Unmasked<typeof ContentBuilderWorkFragment>;

export type AboutEntry = Unmasked<typeof AboutEntryFragment>;
export type BlogTeaserEntry = Unmasked<typeof BlogTeaserFragment>;
export type BlogCardEntry = Unmasked<typeof BlogCardFragment>;
export type BlogIndexEntry = Unmasked<typeof BlogIndexEntryFragment>;
export type BlogFeedEntry = Unmasked<typeof BlogFeedEntryFragment>;
export type BlogSingleEntry = Unmasked<typeof BlogSingleFragment>;

export type PhotoTeaserEntry = Unmasked<typeof PhotoTeaserFragment>;
export type PhotoCardEntry = Unmasked<typeof PhotoCardFragment>;
export type PhotoSingleEntry = Unmasked<typeof PhotoSingleFragment>;

export type ProjectCardEntry = Unmasked<typeof ProjectCardFragment>;

export type WorkTeaserEntry = Unmasked<typeof WorkTeaserFragment>;
export type WorkCardEntry = Unmasked<typeof WorkCardFragment>;
export type WorkSingleEntry = Unmasked<typeof WorkSingleFragment>;

/** An image from Craft. Only where a page asks for them, it brings words and the EXIF data of the camera along. */
export type ImageAsset = Unmasked<typeof ImageFragment> & { title?: string; caption?: string; exif?: string };
