import type { NullToUndefined } from "#lib/graphql/client.server.js";
import type {
  AboutEntryFragment,
  AssetCustomFieldsFragment,
  AssetImageFragment,
  BlogCardFragment,
  BlogFeedEntryFragment,
  BlogIndexEntryFragment,
  BlogSingleFragment,
  ContentBuilderFragment,
  EntrySeoFragment,
  PhotoCardFragment,
  PhotoListItemFragment,
  PhotoSingleFragment,
  ProjectCardFragment,
  WorkCardFragment,
  WorkSingleFragment
} from "#lib/graphql/fragments.js";
import type { ResultOf } from "#lib/graphql/tada.js";

type Unmasked<TFragment> = NullToUndefined<ResultOf<TFragment>>;

export type ContentSeo = Unmasked<typeof EntrySeoFragment>;
export type ContentBlock = Extract<Unmasked<typeof ContentBuilderFragment>, { __typename: string }>;

export type AboutEntry = Unmasked<typeof AboutEntryFragment>;
export type BlogCardEntry = Unmasked<typeof BlogCardFragment>;
export type BlogIndexEntry = Unmasked<typeof BlogIndexEntryFragment>;
export type BlogFeedEntry = Unmasked<typeof BlogFeedEntryFragment>;
export type BlogSingleEntry = Unmasked<typeof BlogSingleFragment>;

export type PhotoCardEntry = Unmasked<typeof PhotoCardFragment>;
export type PhotoListItemEntry = Unmasked<typeof PhotoListItemFragment>;
export type PhotoSingleEntry = Unmasked<typeof PhotoSingleFragment>;

export type ProjectCardEntry = Unmasked<typeof ProjectCardFragment>;

export type WorkCardEntry = Unmasked<typeof WorkCardFragment>;
export type WorkSingleEntry = Unmasked<typeof WorkSingleFragment>;

type BaseAssetImage = Extract<Unmasked<typeof AssetImageFragment>, { __typename: string }>;
type BaseAssetCustomFields = Omit<Extract<Unmasked<typeof AssetCustomFieldsFragment>, { exif: unknown }>, "__typename">;

export type ImageAsset = BaseAssetImage &
  Partial<BaseAssetCustomFields> & {
    svgCode?: string;
  };
