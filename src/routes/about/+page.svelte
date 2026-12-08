<script lang="ts">
  import type { PageProps } from "./$types";
  import Seo from "#lib/components/seo/Seo.svelte";
  import AboutCover from "#lib/components/about/AboutCover.svelte";
  import AboutIntroduction from "#lib/components/about/AboutIntroduction.svelte";
  import AboutTools from "#lib/components/about/AboutTools.svelte";
  import AboutChapter from "#lib/components/about/AboutChapter.svelte";
  import AboutCareer from "#lib/components/about/AboutCareer.svelte";
  import AboutAwards from "#lib/components/about/AboutAwards.svelte";

  let { data }: PageProps = $props();
  let entry = $derived(data.entry);

  const stripTags = (value: string | null | undefined) =>
    value
      ?.replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim() || undefined;

  let portrait = $derived(entry.heroImage?.[0] ?? undefined);
  let portraitNote = $derived(
    portrait && "caption" in portrait ? stripTags(portrait.caption as string | null | undefined) : undefined
  );

  let chapters = $derived(
    [
      { heading: entry.sliderHeadingI, html: entry.sliderRichTextI, images: entry.imageSliderI },
      { heading: entry.sliderHeadingII, html: entry.sliderRichTextII, images: entry.imageSliderII },
      { heading: entry.sliderHeadingIII, html: entry.sliderRichTextIII, images: entry.imageSliderIII }
    ].flatMap((chapter) =>
      chapter.heading
        ? [{ heading: chapter.heading, html: (chapter.html as string | null) ?? undefined, images: chapter.images }]
        : []
    )
  );

  /* Page numbers, as if this were a printed chapter: cover is page 1, the tools spread takes two. */
  const FOLIO_INTRO = 2;
  const FOLIO_TOOLS = 3;
  let folioChapters = $derived(FOLIO_TOOLS + 2);
  let folioCareer = $derived(folioChapters + chapters.length);
</script>

{#if entry.seomatic}
  <Seo seo={entry.seomatic} />
{/if}

<AboutCover
  title={entry.customTitle || entry.title || "About"}
  lead={(entry.description as string | null) ?? undefined}
  image={portrait}
  note={portraitNote}
/>

{#if entry.aboutMeRichText}
  <AboutIntroduction html={entry.aboutMeRichText as string} folio={FOLIO_INTRO} />
{/if}

<AboutTools folio={FOLIO_TOOLS} />

{#each chapters as chapter, index (chapter.heading)}
  <AboutChapter
    index={index + 1}
    heading={chapter.heading}
    html={chapter.html}
    images={chapter.images}
    folio={folioChapters + index}
  />
{/each}

<AboutCareer items={entry.curriculumVitae} folio={folioCareer} />

<AboutAwards
  html={(entry.awardsRichText as string | null) ?? undefined}
  awards={entry.awards}
  folio={folioCareer + 1}
/>
