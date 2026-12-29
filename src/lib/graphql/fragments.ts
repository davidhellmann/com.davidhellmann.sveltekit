import { graphql } from "./tada.js";

export const EntryDataFragment = graphql(`
  fragment entry_data on EntryInterface {
    __typename
    id
    uid
    title
    slug
    uri
    url
    sectionHandle
    typeHandle
  }
`);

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

export const AssetImageFragment = graphql(`
  fragment asset_image on AssetInterface {
    __typename
    id
    url
    width
    height
    title
    alt
    focalPoint
    srcset: url @imagerSrcset(handle: "autoAvif")
  }
`);

export const AssetSvgFragment = graphql(`
  fragment asset_svg on AssetInterface {
    __typename
    id
    svgCode: id @svgToHtml
  }
`);

export const HyperDataFragment = graphql(`
  fragment hyper_data on HyperLinkInterface {
    __typename
    ariaLabel
    classes
    isEmpty
    linkText
    linkUrl
    newWindow
    target
    text
    title
    type
    url
    ... on hyperLinks_Asset_LinkType {
      linkStyle
    }
    ... on hyperLinks_Email_LinkType {
      linkStyle
    }
    ... on hyperLinks_Entry_LinkType {
      linkStyle
    }
    ... on hyperLinks_Phone_LinkType {
      linkStyle
    }
    ... on hyperLinks_Site_LinkType {
      linkStyle
    }
    ... on hyperLinks_Url_LinkType {
      linkStyle
    }
    ... on hyperLink_Asset_LinkType {
      linkStyle
    }
    ... on hyperLink_Email_LinkType {
      linkStyle
    }
    ... on hyperLink_Entry_LinkType {
      linkStyle
    }
    ... on hyperLink_Phone_LinkType {
      linkStyle
    }
    ... on hyperLink_Site_LinkType {
      linkStyle
    }
    ... on hyperLink_Url_LinkType {
      linkStyle
    }
  }
`);

export const AssetCustomFieldsFragment = graphql(
  `
    fragment asset_customFields on AssetInterface {
      ... on images_Asset {
        exif
        customTitle
        caption
        source
        hyperLink {
          ...hyper_data
        }
      }
    }
  `,
  [HyperDataFragment]
);

export const CompanyTitleFragment = graphql(`
  fragment company_title on EntryInterface {
    __typename
    id
    title
  }
`);

export const CompanyCvFragment = graphql(
  `
    fragment company_cv on page_company_Entry {
      __typename
      id
      title
      logoMonochrome {
        ...asset_svg
      }
      logoColor {
        __typename
        url
      }
      hyperLink {
        ...hyper_data
      }
    }
  `,
  [AssetSvgFragment, HyperDataFragment]
);

export const WorkTypeTitleFragment = graphql(`
  fragment work_type_title on EntryInterface {
    __typename
    id
    title
  }
`);

export const WorkAreaTitleFragment = graphql(`
  fragment work_area_title on EntryInterface {
    __typename
    id
    title
  }
`);

export const ContentBuilderFragment = graphql(
  `
    fragment matrix_contentBuilder on contentBuilder_MatrixField {
      __typename
      ... on block_text_Entry {
        __typename
        id
        richText
      }
      ... on block_code_Entry {
        __typename
        id
        codeSnippet {
          language
          value
        }
        codeSnippetName
        codeSnippetDescription
        collapsed
      }
      ... on block_quote_Entry {
        __typename
        id
        quote
        source
        hyperLink {
          ...hyper_data
        }
      }
      ... on block_image_Entry {
        __typename
        id
        image {
          ...asset_image
          ...asset_customFields
        }
        imageRatio
        showCaption
        imageWidth
      }
      ... on block_images_Entry {
        __typename
        id
        images {
          ...asset_image
          ...asset_customFields
        }
        imageRatio
        showCaption
        imagesViewMode
      }
      ... on block_cta_Entry {
        __typename
        id
        headline
        description
        hyperLinks {
          ...hyper_data
        }
      }
    }
  `,
  [AssetImageFragment, AssetCustomFieldsFragment, HyperDataFragment]
);

export const ContentBuilderWorkFragment = graphql(
  `
    fragment matrix_contentBuilderWork on contentBuilderWork_MatrixField {
      __typename
      ... on block_image_Entry {
        __typename
        id
        image {
          ...asset_image
          ...asset_customFields
        }
        imageRatio
        showCaption
        imageWidth
      }
      ... on block_images_Entry {
        __typename
        id
        images {
          ...asset_image
          ...asset_customFields
        }
        imageRatio
        showCaption
        imagesViewMode
      }
    }
  `,
  [AssetImageFragment, AssetCustomFieldsFragment]
);

export const AwardsFragment = graphql(
  `
    fragment matrix_awards on awards_MatrixField {
      ... on block_award_Entry {
        __typename
        id
        award
        date @formatDateTime(format: "short")
        company {
          ...company_title
        }
        hyperLink {
          ...hyper_data
        }
      }
    }
  `,
  [CompanyTitleFragment, HyperDataFragment]
);

export const CurriculumVitaeFragment = graphql(
  `
    fragment matrix_curriculumVitae on curriculumVitae_MatrixField {
      ... on block_curriculumVitae_Entry {
        __typename
        id
        position
        location
        currentPosition
        dateStart @formatDateTime(format: "short")
        dateEnd @formatDateTime(format: "short")
        company {
          ...company_cv
        }
      }
    }
  `,
  [CompanyCvFragment]
);

export const HomeEntryFragment = graphql(
  `
    fragment page_home on page_home_Entry {
      ...entry_data
      ...entry_seo
      description
      descriptionPlain: description @stripTags
      customTitle
      heroImage {
        ...asset_image
        ...asset_customFields
      }
    }
  `,
  [EntryDataFragment, EntrySeoFragment, AssetImageFragment, AssetCustomFieldsFragment]
);

/** What David says about himself in short. It is kept on the about page, and Home shows it too. */
export const AboutIntroFragment = graphql(
  `
    fragment about_intro on page_about_Entry {
      __typename
      avatar {
        ...asset_image
      }
      introHeading
      introText
    }
  `,
  [AssetImageFragment]
);

export const AboutEntryFragment = graphql(
  `
    fragment page_about on page_about_Entry {
      ...entry_data
      ...entry_seo
      description
      descriptionPlain: description @stripTags
      customTitle
      heroImage {
        ...asset_image
        ...asset_customFields
      }
      avatar {
        ...asset_image
      }
      aboutMeRichText
      sliderHeadingI
      sliderRichTextI
      imageSliderI {
        ...asset_image
      }
      sliderHeadingII
      sliderRichTextII
      imageSliderII {
        ...asset_image
      }
      sliderHeadingIII
      sliderRichTextIII
      imageSliderIII {
        ...asset_image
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
  [
    EntryDataFragment,
    EntrySeoFragment,
    AssetImageFragment,
    AssetCustomFieldsFragment,
    AwardsFragment,
    CurriculumVitaeFragment
  ]
);

export const BlogListEntryFragment = graphql(
  `
    fragment page_blogList on page_blogList_Entry {
      ...entry_data
      ...entry_seo
      description
      customTitle
    }
  `,
  [EntryDataFragment, EntrySeoFragment]
);

export const WorkListEntryFragment = graphql(
  `
    fragment page_workList on page_workList_Entry {
      ...entry_data
      ...entry_seo
      description
      customTitle
    }
  `,
  [EntryDataFragment, EntrySeoFragment]
);

export const ProjectListEntryFragment = graphql(
  `
    fragment page_projectList on page_projectList_Entry {
      ...entry_data
      ...entry_seo
      customTitle
      description
    }
  `,
  [EntryDataFragment, EntrySeoFragment]
);

export const ProjectCardFragment = graphql(
  `
    fragment project_card on page_projectSingle_Entry {
      __typename
      id
      slug
      title
      label
      device
      descriptionPlain: description @stripTags
      image {
        ...asset_image
      }
      hyperLink {
        ...hyper_data
      }
    }
  `,
  [AssetImageFragment, HyperDataFragment]
);

export const PhotosListEntryFragment = graphql(
  `
    fragment page_photosList on page_photosList_Entry {
      ...entry_data
      ...entry_seo
      description
      customTitle
    }
  `,
  [EntryDataFragment, EntrySeoFragment]
);

export const CategoryEntryFragment = graphql(
  `
    fragment page_category on page_category_Entry {
      ...entry_data
      ...entry_seo
      description
    }
  `,
  [EntryDataFragment, EntrySeoFragment]
);

export const TopicEntryFragment = graphql(
  `
    fragment page_topic on page_topic_Entry {
      ...entry_data
      ...entry_seo
      description
    }
  `,
  [EntryDataFragment, EntrySeoFragment]
);

export const ContentPageFragment = graphql(
  `
    fragment page_contentBuilder on page_contentBuilder_Entry {
      ...entry_data
      ...entry_seo
      description
      descriptionPlain: description @stripTags
      customTitle
      pageBuilder {
        ... on block_section_Entry {
          __typename
          id
          contentBuilder {
            ...matrix_contentBuilder
          }
        }
      }
    }
  `,
  [EntryDataFragment, EntrySeoFragment, ContentBuilderFragment]
);

export const BlogCardFragment = graphql(
  `
    fragment blog_card on page_blogSingle_Entry {
      ...entry_data
      postDate: postDate @formatDateTime(format: "short")
      customTitle
      descriptionPlain: description @stripTags
      category {
        ...entry_data
      }
      image {
        ...asset_image
      }
      previewBlocks: contentBuilder {
        ... on block_image_Entry {
          __typename
          image {
            ...asset_image
          }
        }
        ... on block_images_Entry {
          __typename
          images(limit: 3) {
            ...asset_image
          }
        }
      }
    }
  `,
  [EntryDataFragment, AssetImageFragment]
);

/** Just enough of every post to count the categories and tags. */
export const BlogIndexEntryFragment = graphql(`
  fragment blog_index_entry on page_blogSingle_Entry {
    id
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

export const BlogFeedEntryFragment = graphql(
  `
    fragment blog_feed_entry on page_blogSingle_Entry {
      ...entry_data
      postDate: postDate @formatDateTime(format: "short")
      postUpdateDate: dateUpdated @formatDateTime(format: "short")
      authors {
        fullName
      }
      description
      descriptionPlain: description @stripTags
      customTitle
      image {
        ...asset_image
        ...asset_customFields
      }
      contentBuilder {
        ...matrix_contentBuilder
      }
      category {
        ...entry_data
      }
      topics {
        ...entry_data
      }
    }
  `,
  [EntryDataFragment, AssetImageFragment, AssetCustomFieldsFragment, ContentBuilderFragment]
);

export const BlogSingleFragment = graphql(
  `
    fragment page_blogSingle on page_blogSingle_Entry {
      ...entry_data
      ...entry_seo
      prev(section: ["blog"], orderBy: "postDate desc") {
        ...entry_data
        ... on page_blogSingle_Entry {
          postDate: postDate @formatDateTime(format: "short")
          category {
            title
          }
        }
      }
      next(section: ["blog"], orderBy: "postDate desc") {
        ...entry_data
        ... on page_blogSingle_Entry {
          postDate: postDate @formatDateTime(format: "short")
          category {
            title
          }
        }
      }
      postDate: postDate @formatDateTime(format: "short")
      postUpdateDate: dateUpdated @formatDateTime(format: "short")
      authors {
        fullName
      }
      description
      descriptionPlain: description @stripTags
      customTitle
      image {
        ...asset_image
        ...asset_customFields
      }
      contentBuilder {
        ...matrix_contentBuilder
      }
      category {
        ...entry_data
      }
      topics {
        ...entry_data
      }
    }
  `,
  [EntryDataFragment, EntrySeoFragment, AssetImageFragment, AssetCustomFieldsFragment, ContentBuilderFragment]
);

export const WorkCardFragment = graphql(
  `
    fragment work_card on page_workSingle_Entry {
      ...entry_data
      postDate: postDate @formatDateTime(format: "short")
      customTitle
      descriptionPlain: description @stripTags
      image {
        ...asset_image
      }
      workAreas {
        ...work_area_title
      }
      workType {
        ...work_type_title
      }
      client {
        ...company_title
      }
      agency {
        ...company_title
      }
    }
  `,
  [EntryDataFragment, AssetImageFragment, WorkAreaTitleFragment, WorkTypeTitleFragment, CompanyTitleFragment]
);

export const WorkSingleFragment = graphql(
  `
    fragment page_workSingle on page_workSingle_Entry {
      ...entry_data
      ...entry_seo
      prev(section: ["work"], orderBy: "postDate desc") {
        ...entry_data
        ... on page_workSingle_Entry {
          postDate: postDate @formatDateTime(format: "short")
          client {
            title
          }
          agency {
            title
          }
        }
      }
      next(section: ["work"], orderBy: "postDate desc") {
        ...entry_data
        ... on page_workSingle_Entry {
          postDate: postDate @formatDateTime(format: "short")
          client {
            title
          }
          agency {
            title
          }
        }
      }
      postDate: postDate @formatDateTime(format: "short")
      description
      descriptionPlain: description @stripTags
      customTitle
      image {
        ...asset_image
        ...asset_customFields
      }
      images {
        ...asset_image
        ...asset_customFields
      }
      imagesMobile {
        ...asset_image
        ...asset_customFields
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
        ...hyper_data
      }
      workAreas {
        ...work_area_title
      }
      workType {
        ...work_type_title
      }
      agency {
        ...company_title
      }
      client {
        ...company_title
      }
    }
  `,
  [
    EntryDataFragment,
    EntrySeoFragment,
    AssetImageFragment,
    AssetCustomFieldsFragment,
    ContentBuilderWorkFragment,
    HyperDataFragment,
    WorkAreaTitleFragment,
    WorkTypeTitleFragment,
    CompanyTitleFragment
  ]
);

export const PhotoCardFragment = graphql(
  `
    fragment photo_card on page_photosSingle_Entry {
      ...entry_data
      postDate: postDate @formatDateTime(format: "short")
      image {
        ...asset_image
        ... on images_Asset {
          exif
        }
      }
      archiveImages: images {
        id
        ... on images_Asset {
          exif
        }
      }
    }
  `,
  [EntryDataFragment, AssetImageFragment]
);

export const PhotoListItemFragment = graphql(
  `
    fragment photo_list_item on page_photosSingle_Entry {
      ...entry_data
      postDate: postDate @formatDateTime(format: "short")
      archiveImages: images {
        id
        ... on images_Asset {
          exif
        }
      }
      previewImages: images(limit: 4) {
        ...asset_image
      }
    }
  `,
  [EntryDataFragment, AssetImageFragment]
);

export const PhotoSingleFragment = graphql(
  `
    fragment page_photosSingle on page_photosSingle_Entry {
      ...entry_data
      ...entry_seo
      prev(section: ["photos"], orderBy: "postDate desc") {
        ...entry_data
        ... on page_photosSingle_Entry {
          postDate: postDate @formatDateTime(format: "short")
          images {
            id
          }
        }
      }
      next(section: ["photos"], orderBy: "postDate desc") {
        ...entry_data
        ... on page_photosSingle_Entry {
          postDate: postDate @formatDateTime(format: "short")
          images {
            id
          }
        }
      }
      postDate: postDate @formatDateTime(format: "short")
      customTitle
      description
      images {
        ...asset_image
        ...asset_customFields
      }
    }
  `,
  [EntryDataFragment, EntrySeoFragment, AssetImageFragment, AssetCustomFieldsFragment]
);

export const LlmsEntryFragment = graphql(`
  fragment llms_entry on EntryInterface {
    __typename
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
