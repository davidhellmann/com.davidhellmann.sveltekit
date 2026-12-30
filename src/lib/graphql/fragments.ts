import { graphql } from "./tada.js";

/*
 * Every fragment asks for what its view shows and nothing more, the types follow from it. A field that is missing here
 * is a type error there. Small parts first, then what a list or a link shows of an entry, then the whole entries.
 */

export const EntrySeoFragment = graphql(`
  fragment entry_seo on EntryInterface {
    seomatic(asArray: true) {
      metaTagContainer
      metaLinkContainer
      metaTitleContainer
      metaJsonLdContainer
    }
  }
`);

/** An image to look at. */
export const ImageFragment = graphql(`
  fragment image on AssetInterface {
    id
    url
    width
    height
    alt
    focalPoint
    srcset: url @imagerSrcset(handle: "autoAvif")
  }
`);

/** An image to read about: what Markdown and RSS say, and the line below the large view. */
export const ImageTextFragment = graphql(`
  fragment image_text on AssetInterface {
    url
    alt
    title
    ... on images_Asset {
      caption
    }
  }
`);

/** Read links with `getLinks`, it knows which of the fields counts. */
export const LinkFragment = graphql(`
  fragment link on HyperLinkInterface {
    url
    linkUrl
    text
    linkText
  }
`);

export const ContentBuilderFragment = graphql(
  `
    fragment matrix_contentBuilder on contentBuilder_MatrixField {
      __typename
      ... on block_text_Entry {
        richText
      }
      ... on block_code_Entry {
        codeSnippet {
          language
          value
        }
        codeSnippetName
        codeSnippetDescription
      }
      ... on block_quote_Entry {
        quote
        source
        hyperLink {
          ...link
        }
      }
      ... on block_image_Entry {
        image {
          ...image
          ...image_text
        }
      }
      ... on block_images_Entry {
        images {
          ...image
          ...image_text
        }
        imagesViewMode
      }
      ... on block_cta_Entry {
        headline
        description
        hyperLinks {
          ...link
        }
      }
    }
  `,
  [ImageFragment, ImageTextFragment, LinkFragment]
);

/** Projects show their images as screens. These blocks only reach the Markdown. */
export const ContentBuilderWorkFragment = graphql(
  `
    fragment matrix_contentBuilderWork on contentBuilderWork_MatrixField {
      __typename
      ... on block_image_Entry {
        image {
          ...image_text
        }
      }
      ... on block_images_Entry {
        images {
          ...image_text
        }
      }
    }
  `,
  [ImageTextFragment]
);

/** A post in a line of text: the list on Home and the way to the next one. */
export const BlogTeaserFragment = graphql(`
  fragment blog_teaser on page_blogSingle_Entry {
    title
    customTitle
    uri
    postDate: postDate @formatDateTime(format: "short")
    category {
      title
    }
  }
`);

export const BlogCardFragment = graphql(
  `
    fragment blog_card on page_blogSingle_Entry {
      ...blog_teaser
      image {
        ...image
      }
      previewBlocks: contentBuilder {
        ... on block_image_Entry {
          image {
            ...image
          }
        }
        ... on block_images_Entry {
          images(limit: 3) {
            ...image
          }
        }
      }
    }
  `,
  [BlogTeaserFragment, ImageFragment]
);

/** Just enough of every post to count the categories and tags. */
export const BlogIndexEntryFragment = graphql(`
  fragment blog_index_entry on page_blogSingle_Entry {
    postDate: postDate @formatDateTime(format: "short")
    category {
      title
      slug
    }
    topics {
      title
      slug
    }
  }
`);

export const WorkTeaserFragment = graphql(`
  fragment work_teaser on page_workSingle_Entry {
    title
    customTitle
    uri
    postDate: postDate @formatDateTime(format: "short")
    client {
      title
    }
    agency {
      title
    }
  }
`);

export const WorkCardFragment = graphql(
  `
    fragment work_card on page_workSingle_Entry {
      ...work_teaser
      slug
      image {
        ...image
      }
      workAreas {
        title
      }
      workType {
        title
      }
    }
  `,
  [WorkTeaserFragment, ImageFragment]
);

/** The ids are only there to count the photos. */
export const PhotoTeaserFragment = graphql(`
  fragment photo_teaser on page_photosSingle_Entry {
    title
    uri
    postDate: postDate @formatDateTime(format: "short")
    images {
      id
    }
  }
`);

export const PhotoListItemFragment = graphql(
  `
    fragment photo_list_item on page_photosSingle_Entry {
      ...photo_teaser
      previewImages: images(limit: 4) {
        ...image
      }
    }
  `,
  [PhotoTeaserFragment, ImageFragment]
);

export const PhotoCardFragment = graphql(
  `
    fragment photo_card on page_photosSingle_Entry {
      title
      uri
      image {
        ...image
      }
      images {
        ... on images_Asset {
          exif
        }
      }
    }
  `,
  [ImageFragment]
);

export const ProjectCardFragment = graphql(
  `
    fragment project_card on page_projectSingle_Entry {
      slug
      title
      label
      descriptionPlain: description @stripTags
      image {
        ...image
      }
      icon {
        ...image
      }
      screens {
        title
        ...image
      }
      hyperLink {
        ...link
      }
    }
  `,
  [ImageFragment, LinkFragment]
);

export const HomeEntryFragment = graphql(
  `
    fragment page_home on page_home_Entry {
      ...entry_seo
      customTitle
      description
    }
  `,
  [EntrySeoFragment]
);

/** What David says about himself in short. It is kept on the about page, and Home shows it too. */
export const AboutIntroFragment = graphql(
  `
    fragment about_intro on page_about_Entry {
      avatar {
        ...image
      }
      introHeading
      introText
    }
  `,
  [ImageFragment]
);

export const AwardsFragment = graphql(
  `
    fragment matrix_awards on awards_MatrixField {
      ... on block_award_Entry {
        award
        date @formatDateTime(format: "short")
        company {
          title
        }
        hyperLink {
          ...link
        }
      }
    }
  `,
  [LinkFragment]
);

export const CurriculumVitaeFragment = graphql(`
  fragment matrix_curriculumVitae on curriculumVitae_MatrixField {
    ... on block_curriculumVitae_Entry {
      position
      location
      currentPosition
      dateStart @formatDateTime(format: "short")
      dateEnd @formatDateTime(format: "short")
      company {
        title
        ... on page_company_Entry {
          logoMonochrome {
            svgCode: id @svgToHtml
          }
          logoColor {
            url
          }
        }
      }
    }
  }
`);

export const AboutEntryFragment = graphql(
  `
    fragment page_about on page_about_Entry {
      ...entry_seo
      title
      description
      descriptionPlain: description @stripTags
      avatar {
        ...image
      }
      aboutMeRichText
      sliderHeadingI
      sliderRichTextI
      imageSliderI {
        ...image
      }
      sliderHeadingII
      sliderRichTextII
      imageSliderII {
        ...image
      }
      sliderHeadingIII
      sliderRichTextIII
      imageSliderIII {
        ...image
      }
      awardsRichText
      awards {
        ...matrix_awards
      }
      curriculumVitae {
        ...matrix_curriculumVitae
      }
    }
  `,
  [EntrySeoFragment, ImageFragment, AwardsFragment, CurriculumVitaeFragment]
);

export const BlogListEntryFragment = graphql(
  `
    fragment page_blogList on page_blogList_Entry {
      ...entry_seo
      description
    }
  `,
  [EntrySeoFragment]
);

export const WorkListEntryFragment = graphql(
  `
    fragment page_workList on page_workList_Entry {
      ...entry_seo
      description
    }
  `,
  [EntrySeoFragment]
);

export const ProjectListEntryFragment = graphql(
  `
    fragment page_projectList on page_projectList_Entry {
      ...entry_seo
      description
    }
  `,
  [EntrySeoFragment]
);

export const PhotosListEntryFragment = graphql(
  `
    fragment page_photosList on page_photosList_Entry {
      ...entry_seo
      description
    }
  `,
  [EntrySeoFragment]
);

export const CategoryEntryFragment = graphql(
  `
    fragment page_category on page_category_Entry {
      ...entry_seo
      title
    }
  `,
  [EntrySeoFragment]
);

export const TopicEntryFragment = graphql(
  `
    fragment page_topic on page_topic_Entry {
      ...entry_seo
      title
    }
  `,
  [EntrySeoFragment]
);

export const ContentPageFragment = graphql(
  `
    fragment page_contentBuilder on page_contentBuilder_Entry {
      ...entry_seo
      title
      customTitle
      pageBuilder {
        ... on block_section_Entry {
          contentBuilder {
            ...matrix_contentBuilder
          }
        }
      }
    }
  `,
  [EntrySeoFragment, ContentBuilderFragment]
);

/** The page and its Markdown share this one, so they also share the answer in the cache. The same goes for projects. */
export const BlogSingleFragment = graphql(
  `
    fragment page_blogSingle on page_blogSingle_Entry {
      ...entry_seo
      title
      customTitle
      slug
      postDate: postDate @formatDateTime(format: "short")
      descriptionPlain: description @stripTags
      image {
        ...image_text
      }
      contentBuilder {
        ...matrix_contentBuilder
      }
      category {
        title
        slug
      }
      topics {
        title
        slug
      }
      prev(section: ["blog"], orderBy: "postDate desc") {
        ...blog_teaser
      }
      next(section: ["blog"], orderBy: "postDate desc") {
        ...blog_teaser
      }
    }
  `,
  [EntrySeoFragment, ImageTextFragment, ContentBuilderFragment, BlogTeaserFragment]
);

export const BlogFeedEntryFragment = graphql(
  `
    fragment blog_feed_entry on page_blogSingle_Entry {
      title
      customTitle
      slug
      uri
      url
      postDate: postDate @formatDateTime(format: "short")
      authors {
        fullName
      }
      description
      descriptionPlain: description @stripTags
      contentBuilder {
        ...matrix_contentBuilder
      }
      category {
        title
      }
      topics {
        title
      }
    }
  `,
  [ContentBuilderFragment]
);

export const WorkSingleFragment = graphql(
  `
    fragment page_workSingle on page_workSingle_Entry {
      ...entry_seo
      ...work_teaser
      slug
      description
      descriptionPlain: description @stripTags
      image {
        ...image
        ...image_text
      }
      images {
        ...image
      }
      imagesMobile {
        ...image
      }
      contentBuilderWork {
        ...matrix_contentBuilderWork
      }
      colors {
        color
      }
      clientWords
      projectDescription
      projectLink {
        ...link
      }
      workAreas {
        title
      }
      workType {
        title
      }
      prev(section: ["work"], orderBy: "postDate desc") {
        ...work_teaser
      }
      next(section: ["work"], orderBy: "postDate desc") {
        ...work_teaser
      }
    }
  `,
  [EntrySeoFragment, WorkTeaserFragment, ImageFragment, ImageTextFragment, ContentBuilderWorkFragment, LinkFragment]
);

export const PhotoSingleFragment = graphql(
  `
    fragment page_photosSingle on page_photosSingle_Entry {
      ...entry_seo
      title
      postDate: postDate @formatDateTime(format: "short")
      images {
        ...image
        ... on images_Asset {
          exif
        }
      }
      prev(section: ["photos"], orderBy: "postDate desc") {
        ...photo_teaser
      }
      next(section: ["photos"], orderBy: "postDate desc") {
        ...photo_teaser
      }
    }
  `,
  [EntrySeoFragment, ImageFragment, PhotoTeaserFragment]
);

export const LlmsEntryFragment = graphql(`
  fragment llms_entry on EntryInterface {
    slug
    title
    ... on page_blogSingle_Entry {
      customTitle
      descriptionPlain: description @stripTags
    }
    ... on page_workSingle_Entry {
      customTitle
      descriptionPlain: description @stripTags
    }
  }
`);
