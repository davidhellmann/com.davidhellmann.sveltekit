import { executeCmsQuery, type PreviewTokens } from "#lib/graphql/client.server.js";
import { isSlug } from "#lib/graphql/slug.js";
import { getEntriesOfType, getEntryOfType } from "#lib/graphql/entry-type.js";
import {
  GetAboutEntryQuery,
  GetBlogArchivePageQuery,
  GetBlogCategoryPageQuery,
  GetBlogFeedQuery,
  GetBlogIndexQuery,
  GetBlogSingleQuery,
  GetBlogTopicPageQuery,
  GetHomePageQuery,
  GetLlmsIndexQuery,
  GetPageByUriQuery,
  GetPhotoSingleQuery,
  GetPhotosArchivePageQuery,
  GetProjectsPageQuery,
  GetSectionCountsQuery,
  GetSeomaticQuery,
  GetWorkArchivePageQuery,
  GetWorkSingleQuery
} from "#lib/graphql/queries.js";
import type { VariablesOf } from "#lib/graphql/tada.js";

export type { PreviewTokens };

export const getHomePage = async (tokens?: PreviewTokens) => {
  const data = await executeCmsQuery(GetHomePageQuery, {}, tokens);
  return {
    entry: getEntryOfType(data.homeEntries, "page_home_Entry"),
    about: getEntryOfType(data.aboutEntries, "page_about_Entry"),
    blogEntries: getEntriesOfType(data.blogEntries, "page_blogSingle_Entry"),
    workEntries: getEntriesOfType(data.workEntries, "page_workSingle_Entry"),
    photoEntries: getEntriesOfType(data.photoEntries, "page_photosSingle_Entry")
  };
};

export const getAbout = async (tokens?: PreviewTokens) => {
  const data = await executeCmsQuery(GetAboutEntryQuery, {}, tokens);
  return getEntryOfType(data.entries, "page_about_Entry");
};

export const getSectionCounts = (since: string) => executeCmsQuery(GetSectionCountsQuery, { since: [since] });

export const getPageByUri = async (uri: string, tokens?: PreviewTokens) => {
  if (!isSlug(uri)) return undefined;
  const data = await executeCmsQuery(GetPageByUriQuery, { uri: [uri] }, tokens);
  return getEntryOfType(data.entries, "page_contentBuilder_Entry");
};

export const getBlogArchivePage = async (
  variables: Pick<VariablesOf<typeof GetBlogArchivePageQuery>, "limit" | "offset">,
  tokens?: PreviewTokens
) => {
  const data = await executeCmsQuery(GetBlogArchivePageQuery, variables, tokens);
  return {
    blogEntry: getEntryOfType(data.blogListEntries, "page_blogList_Entry"),
    entries: getEntriesOfType(data.entries, "page_blogSingle_Entry"),
    entryCount: data.entryCount ?? 0
  };
};

export const getBlogIndex = async (tokens?: PreviewTokens) => {
  const data = await executeCmsQuery(GetBlogIndexQuery, {}, tokens);
  return getEntriesOfType(data.entries, "page_blogSingle_Entry");
};

export const getBlogCategoryPage = async (
  variables: { slug: string; limit: number; offset: number },
  tokens?: PreviewTokens
) => {
  if (!isSlug(variables.slug)) return undefined;
  const data = await executeCmsQuery(
    GetBlogCategoryPageQuery,
    { slug: [variables.slug], limit: variables.limit, offset: variables.offset },
    tokens
  );
  return {
    categoryEntry: getEntryOfType(data.categoryEntries, "page_category_Entry"),
    entries: getEntriesOfType(data.entries, "page_blogSingle_Entry"),
    entryCount: data.entryCount ?? 0
  };
};

export const getBlogTopicPage = async (
  variables: { slug: string; limit: number; offset: number },
  tokens?: PreviewTokens
) => {
  if (!isSlug(variables.slug)) return undefined;
  const data = await executeCmsQuery(
    GetBlogTopicPageQuery,
    { slug: [variables.slug], limit: variables.limit, offset: variables.offset },
    tokens
  );
  return {
    topicEntry: getEntryOfType(data.topicEntries, "page_topic_Entry"),
    entries: getEntriesOfType(data.entries, "page_blogSingle_Entry"),
    entryCount: data.entryCount ?? 0
  };
};

export const getBlogPost = async (slug: string, tokens?: PreviewTokens) => {
  if (!isSlug(slug)) return undefined;
  const data = await executeCmsQuery(GetBlogSingleQuery, { slug: [slug] }, tokens);
  return getEntryOfType(data.entries, "page_blogSingle_Entry");
};

export const getBlogFeedPosts = async (limit = 20, tokens?: PreviewTokens) => {
  const data = await executeCmsQuery(GetBlogFeedQuery, { limit }, tokens);
  return getEntriesOfType(data.entries, "page_blogSingle_Entry");
};

export const getWorkArchivePage = async (limit = 100, tokens?: PreviewTokens) => {
  const data = await executeCmsQuery(GetWorkArchivePageQuery, { limit }, tokens);
  return {
    workEntry: getEntryOfType(data.workListEntries, "page_workList_Entry"),
    workEntries: getEntriesOfType(data.entries, "page_workSingle_Entry")
  };
};

export const getProjectsPage = async (tokens?: PreviewTokens) => {
  const data = await executeCmsQuery(GetProjectsPageQuery, {}, tokens);
  return {
    projectsEntry: getEntryOfType(data.projectListEntries, "page_projectList_Entry"),
    projectEntries: getEntriesOfType(data.entries, "page_projectSingle_Entry")
  };
};

export const getWorkProject = async (slug: string, tokens?: PreviewTokens) => {
  if (!isSlug(slug)) return undefined;
  const data = await executeCmsQuery(GetWorkSingleQuery, { slug: [slug] }, tokens);
  return getEntryOfType(data.entries, "page_workSingle_Entry");
};

export const getPhotosArchivePage = async (
  variables: Pick<VariablesOf<typeof GetPhotosArchivePageQuery>, "limit" | "offset">,
  tokens?: PreviewTokens
) => {
  const data = await executeCmsQuery(GetPhotosArchivePageQuery, variables, tokens);
  return {
    photosEntry: getEntryOfType(data.photosListEntries, "page_photosList_Entry"),
    entries: getEntriesOfType(data.entries, "page_photosSingle_Entry"),
    entryCount: data.entryCount ?? 0
  };
};

export const getPhotoGallery = async (slug: string, tokens?: PreviewTokens) => {
  if (!isSlug(slug)) return undefined;
  const data = await executeCmsQuery(GetPhotoSingleQuery, { slug: [slug] }, tokens);
  return getEntryOfType(data.entries, "page_photosSingle_Entry");
};

export const getLlmsIndex = async (
  variables: Pick<VariablesOf<typeof GetLlmsIndexQuery>, "blogLimit" | "workLimit">,
  tokens?: PreviewTokens
) => {
  const data = await executeCmsQuery(GetLlmsIndexQuery, variables, tokens);
  return {
    blog: getEntriesOfType(data.blogEntries, "page_blogSingle_Entry"),
    work: getEntriesOfType(data.workEntries, "page_workSingle_Entry")
  };
};

export const getSeomaticData = (variables: VariablesOf<typeof GetSeomaticQuery>, tokens?: PreviewTokens) =>
  executeCmsQuery(GetSeomaticQuery, variables, tokens);
