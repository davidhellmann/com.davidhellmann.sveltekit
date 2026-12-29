import { graphql } from "./tada.js";
import {
  AboutEntryFragment,
  AboutIntroFragment,
  BlogCardFragment,
  BlogFeedEntryFragment,
  BlogIndexEntryFragment,
  BlogListEntryFragment,
  BlogSingleFragment,
  BlogTeaserFragment,
  CategoryEntryFragment,
  ContentPageFragment,
  HomeEntryFragment,
  LlmsEntryFragment,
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
} from "./fragments.js";

export const GetHomePageQuery = graphql(
  `
    query GetHomePage($site: [String] = ["davidhellmann_en"]) {
      homeEntries: entries(site: $site, section: ["home"], limit: 1) {
        __typename
        ...page_home
      }
      aboutEntries: entries(site: $site, section: ["pages"], slug: ["about"], limit: 1) {
        __typename
        ...about_intro
      }
      blogEntries: entries(site: $site, section: ["blog"], limit: 3, orderBy: "postDate DESC") {
        __typename
        ...blog_teaser
      }
      workEntries: entries(site: $site, section: ["work"], limit: 6, orderBy: "postDate DESC") {
        __typename
        ...work_card
      }
      photoEntries: entries(site: $site, section: ["photos"], limit: 12, orderBy: "postDate DESC") {
        __typename
        ...photo_card
      }
    }
  `,
  [HomeEntryFragment, AboutIntroFragment, BlogTeaserFragment, WorkCardFragment, PhotoCardFragment]
);

export const GetAboutEntryQuery = graphql(
  `
    query GetAboutEntry($site: [String] = ["davidhellmann_en"]) {
      entries(site: $site, section: ["pages"], slug: ["about"], limit: 1) {
        __typename
        ...page_about
      }
    }
  `,
  [AboutEntryFragment]
);

/** For the small numbers in the navigation: how much there is, and how much came in since a date. */
export const GetSectionCountsQuery = graphql(`
  query GetSectionCounts($site: [String] = ["davidhellmann_en"], $since: [String]!) {
    work: entryCount(site: $site, section: ["work"])
    workNew: entryCount(site: $site, section: ["work"], postDate: $since)
    projectsNew: entryCount(site: $site, section: ["projects"], postDate: $since)
    blog: entryCount(site: $site, section: ["blog"])
    blogNew: entryCount(site: $site, section: ["blog"], postDate: $since)
    photos: entryCount(site: $site, section: ["photos"])
    photosNew: entryCount(site: $site, section: ["photos"], postDate: $since)
  }
`);

export const GetPageByUriQuery = graphql(
  `
    query GetPageByUri($site: [String] = ["davidhellmann_en"], $uri: [String]!) {
      entries(site: $site, section: ["pages"], uri: $uri, limit: 1) {
        __typename
        ...page_contentBuilder
      }
    }
  `,
  [ContentPageFragment]
);

export const GetBlogArchivePageQuery = graphql(
  `
    query GetBlogArchivePage(
      $site: [String] = ["davidhellmann_en"]
      $limit: Int = 24
      $offset: Int = 0
      $orderBy: String = "postDate DESC"
    ) {
      blogListEntries: entries(site: $site, section: ["pages"], type: ["page_blogList"], limit: 1) {
        __typename
        ...page_blogList
      }
      entries(site: $site, section: ["blog"], limit: $limit, offset: $offset, orderBy: $orderBy) {
        __typename
        ...blog_card
      }
      entryCount(site: $site, section: ["blog"])
    }
  `,
  [BlogListEntryFragment, BlogCardFragment]
);

export const GetBlogIndexQuery = graphql(
  `
    query GetBlogIndex($site: [String] = ["davidhellmann_en"]) {
      entries(site: $site, section: ["blog"], limit: 1000, orderBy: "postDate DESC") {
        __typename
        ...blog_index_entry
      }
    }
  `,
  [BlogIndexEntryFragment]
);

export const GetBlogCategoryPageQuery = graphql(
  `
    query GetBlogCategoryPage(
      $site: [String] = ["davidhellmann_en"]
      $slug: [String]!
      $limit: Int = 24
      $offset: Int = 0
      $orderBy: String = "postDate DESC"
    ) {
      categoryEntries: entries(site: $site, section: ["categories"], slug: $slug, limit: 1) {
        __typename
        ...page_category
      }
      entries(
        site: $site
        section: ["blog"]
        limit: $limit
        offset: $offset
        orderBy: $orderBy
        relatedToEntries: [{ section: ["categories"], slug: $slug }]
      ) {
        __typename
        ...blog_card
      }
      entryCount(site: $site, section: ["blog"], relatedToEntries: [{ section: ["categories"], slug: $slug }])
    }
  `,
  [CategoryEntryFragment, BlogCardFragment]
);

export const GetBlogTopicPageQuery = graphql(
  `
    query GetBlogTopicPage(
      $site: [String] = ["davidhellmann_en"]
      $slug: [String]!
      $limit: Int = 24
      $offset: Int = 0
      $orderBy: String = "postDate DESC"
    ) {
      topicEntries: entries(site: $site, section: ["topics"], slug: $slug, limit: 1) {
        __typename
        ...page_topic
      }
      entries(
        site: $site
        section: ["blog"]
        limit: $limit
        offset: $offset
        orderBy: $orderBy
        relatedToEntries: [{ section: ["topics"], slug: $slug }]
      ) {
        __typename
        ...blog_card
      }
      entryCount(site: $site, section: ["blog"], relatedToEntries: [{ section: ["topics"], slug: $slug }])
    }
  `,
  [TopicEntryFragment, BlogCardFragment]
);

export const GetBlogSingleQuery = graphql(
  `
    query GetBlogSingle($site: [String] = ["davidhellmann_en"], $slug: [String]!) {
      entries(site: $site, section: ["blog"], slug: $slug, limit: 1) {
        __typename
        ...page_blogSingle
      }
    }
  `,
  [BlogSingleFragment]
);

export const GetBlogFeedQuery = graphql(
  `
    query GetBlogFeed($site: [String] = ["davidhellmann_en"], $limit: Int = 20) {
      entries(site: $site, section: ["blog"], limit: $limit, orderBy: "postDate DESC") {
        __typename
        ...blog_feed_entry
      }
    }
  `,
  [BlogFeedEntryFragment]
);

export const GetWorkArchivePageQuery = graphql(
  `
    query GetWorkArchivePage(
      $site: [String] = ["davidhellmann_en"]
      $limit: Int = 100
      $orderBy: String = "postDate DESC"
    ) {
      workListEntries: entries(site: $site, section: ["pages"], type: ["page_workList"], limit: 1) {
        __typename
        ...page_workList
      }
      entries(site: $site, section: ["work"], limit: $limit, orderBy: $orderBy) {
        __typename
        ...work_card
      }
    }
  `,
  [WorkListEntryFragment, WorkCardFragment]
);

// No orderBy: Craft then uses the section's own order, which editors set by dragging.
export const GetProjectsPageQuery = graphql(
  `
    query GetProjectsPage($site: [String] = ["davidhellmann_en"], $limit: Int = 100) {
      projectListEntries: entries(site: $site, section: ["pages"], type: ["page_projectList"], limit: 1) {
        __typename
        ...page_projectList
      }
      entries(site: $site, section: ["projects"], limit: $limit) {
        __typename
        ...project_card
      }
    }
  `,
  [ProjectListEntryFragment, ProjectCardFragment]
);

export const GetWorkSingleQuery = graphql(
  `
    query GetWorkSingle($site: [String] = ["davidhellmann_en"], $slug: [String]!) {
      entries(site: $site, section: ["work"], slug: $slug, limit: 1) {
        __typename
        ...page_workSingle
      }
    }
  `,
  [WorkSingleFragment]
);

export const GetPhotosArchivePageQuery = graphql(
  `
    query GetPhotosArchivePage(
      $site: [String] = ["davidhellmann_en"]
      $limit: Int = 24
      $offset: Int = 0
      $orderBy: String = "postDate DESC"
    ) {
      photosListEntries: entries(site: $site, section: ["pages"], type: ["page_photosList"], limit: 1) {
        __typename
        ...page_photosList
      }
      entries(site: $site, section: ["photos"], limit: $limit, offset: $offset, orderBy: $orderBy) {
        __typename
        ...photo_list_item
      }
      entryCount(site: $site, section: ["photos"])
    }
  `,
  [PhotosListEntryFragment, PhotoListItemFragment]
);

export const GetPhotoSingleQuery = graphql(
  `
    query GetPhotoSingle($site: [String] = ["davidhellmann_en"], $slug: [String]!) {
      entries(site: $site, section: ["photos"], slug: $slug, limit: 1) {
        __typename
        ...page_photosSingle
      }
    }
  `,
  [PhotoSingleFragment]
);

export const GetLlmsIndexQuery = graphql(
  `
    query GetLlmsIndex($site: [String] = ["davidhellmann_en"], $blogLimit: Int = 12, $workLimit: Int = 100) {
      blogEntries: entries(site: $site, section: ["blog"], limit: $blogLimit, orderBy: "postDate DESC") {
        __typename
        ...llms_entry
      }
      workEntries: entries(site: $site, section: ["work"], limit: $workLimit, orderBy: "postDate DESC") {
        __typename
        ...llms_entry
      }
    }
  `,
  [LlmsEntryFragment]
);

export const GetSeomaticQuery = graphql(`
  query GetSeomatic($site: String = "davidhellmann_en", $uri: String, $asArray: Boolean = true) {
    seomatic(site: $site, uri: $uri, asArray: $asArray) {
      frontendTemplates {
        contents
        filename
      }
      sitemapIndexes {
        contents
        filename
      }
      sitemapStyles {
        contents
        filename
      }
      sitemaps {
        contents
        filename
      }
    }
  }
`);
