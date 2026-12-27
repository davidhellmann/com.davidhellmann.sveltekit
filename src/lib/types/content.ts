import type { NullToUndefined } from "#lib/graphql/client.server.js";
import type {
  AboutEntryFragment,
  AssetCustomFieldsFragment,
  AssetImageFragment,
  BlogCardFragment,
  BlogFeedEntryFragment,
  BlogIndexEntryFragment,
  BlogListEntryFragment,
  BlogSingleFragment,
  CategoryEntryFragment,
  ContentBuilderFragment,
  ContentPageFragment,
  CurriculumVitaeFragment,
  EntryDataFragment,
  EntrySeoFragment,
  HomeEntryFragment,
  HyperDataFragment,
  PhotoCardFragment,
  PhotoListItemFragment,
  PhotoSingleFragment,
  PhotosListEntryFragment,
  ProjectCardFragment,
  ProjectListEntryFragment,
  TopicEntryFragment,
  WorkCardFragment,
  WorkListEntryFragment,
  WorkSingleFragment
} from "#lib/graphql/fragments.js";
import type { ResultOf } from "#lib/graphql/tada.js";

type Unmasked<TFragment> = NullToUndefined<ResultOf<TFragment>>;

export type ContentLink = Extract<Unmasked<typeof EntryDataFragment>, { __typename: string }>;
export type ContentSeo = Unmasked<typeof EntrySeoFragment>;
export type Hyperlink = Extract<Unmasked<typeof HyperDataFragment>, { __typename: string }>;
export type ContentBlock = Extract<Unmasked<typeof ContentBuilderFragment>, { __typename: string }>;
export type CurriculumVitaeEntry = Extract<Unmasked<typeof CurriculumVitaeFragment>, { __typename: string }>;

export type AboutEntry = Unmasked<typeof AboutEntryFragment>;
export type BlogListEntry = Unmasked<typeof BlogListEntryFragment>;
export type BlogCardEntry = Unmasked<typeof BlogCardFragment>;
export type BlogIndexEntry = Unmasked<typeof BlogIndexEntryFragment>;
export type BlogFeedEntry = Unmasked<typeof BlogFeedEntryFragment>;
export type BlogSingleEntry = Unmasked<typeof BlogSingleFragment>;
export type BlogEntry = Omit<BlogCardEntry, "previewBlocks"> & Partial<BlogSingleEntry> & Partial<BlogFeedEntry>;

export type BlogCategoryEntry = Unmasked<typeof CategoryEntryFragment>;
export type BlogTopicEntry = Unmasked<typeof TopicEntryFragment>;
export type ContentPageEntry = Unmasked<typeof ContentPageFragment>;
export type HomeEntry = Unmasked<typeof HomeEntryFragment>;
export type PhotosListEntry = Unmasked<typeof PhotosListEntryFragment>;
export type PhotoCardEntry = Unmasked<typeof PhotoCardFragment>;
export type PhotoListItemEntry = Unmasked<typeof PhotoListItemFragment>;
export type PhotoSingleEntry = Unmasked<typeof PhotoSingleFragment>;
export type PhotosEntry = Omit<PhotoCardEntry, "image"> &
  Partial<Omit<PhotoListItemEntry, "image">> &
  Partial<Omit<PhotoSingleEntry, "image">> & {
    image?: (ImageAsset | undefined)[];
  };

export type ProjectListEntry = Unmasked<typeof ProjectListEntryFragment>;
export type ProjectCardEntry = Unmasked<typeof ProjectCardFragment>;

export type WorkListEntry = Unmasked<typeof WorkListEntryFragment>;
export type WorkCardEntry = Unmasked<typeof WorkCardFragment>;
export type WorkSingleEntry = Unmasked<typeof WorkSingleFragment>;
export type WorkEntry = Omit<WorkCardEntry, "image"> &
  Partial<Omit<WorkSingleEntry, "image">> & {
    image?: (ImageAsset | undefined)[];
  };

type BaseAssetImage = Extract<Unmasked<typeof AssetImageFragment>, { __typename: string }>;
type BaseAssetCustomFields = Omit<Extract<Unmasked<typeof AssetCustomFieldsFragment>, { exif: unknown }>, "__typename">;

export type ImageAsset = BaseAssetImage &
  Partial<BaseAssetCustomFields> & {
    svgCode?: string;
  };
