<script lang="ts">
  import type { PageProps } from "./$types";
  import Seo from "#lib/components/seo/Seo.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import Headline from "#lib/components/text/Headline.svelte";
  import Image from "#lib/components/media/Image.svelte";
  import AboutSlider from "#lib/components/sections/AboutSlider.svelte";
  import Glass from "#lib/components/decorative/Glass.svelte";
  import CurriculumVitae from "#lib/components/sections/CurriculumVitae.svelte";
  import { useSplitText } from "#lib/actions/action.splitText.js";
  import { useWaypoint } from "#lib/actions/action.waypoint.js";

  let { data }: PageProps = $props();
  let entry = $derived(data.entry);
</script>

{#if entry?.seomatic}
  <Seo seo={entry.seomatic} />
{/if}

<div class="fluid-grid about-content">
  {#if entry?.heroImage}
    <Image
      className="hero-image"
      lazy={false}
      fetchPriority="high"
      preload={true}
      noscript={false}
      image={entry?.heroImage[0]}
      sizes="(min-width: 1600px) 1800px, (min-width: 1024px) 1200px, 100vw"
    />
  {/if}

  <Glass preset="glass-home" className="about-glass span-popout">
    {#if entry?.customTitle}
      <h1 data-split-text class="hero-headline" use:useSplitText={{ direction: "fromTop" }}>
        {#each entry.customTitle.split("$") as line, index (`${line}-${index}`)}
          {#if index > 0}<br />{/if}
          {line}
        {/each}
      </h1>
    {/if}

    {#if entry?.description}
      <div use:useWaypoint={{ delay: 600, staggeringDelay: 100 }} data-waypoint class="hero-copy-grid">
        <RichText data-waypoint-target className="is-fadeInUp span-content hero-subline" html={entry?.description} />
        <RichText
          data-waypoint-target
          className="is-fadeInUp span-content hero-richtext"
          html={entry?.aboutMeRichText}
        />
      </div>
    {/if}
  </Glass>

  {#if entry?.imageSliderI && entry?.sliderHeadingI}
    <AboutSlider
      className="slider-section"
      images={entry?.imageSliderI}
      headline={entry?.sliderHeadingI}
      html={entry?.sliderRichTextI}
    />
  {/if}

  {#if entry?.imageSliderII && entry?.sliderHeadingII}
    <AboutSlider
      autoScrollOptions={{ direction: "backward" }}
      images={entry?.imageSliderII}
      headline={entry?.sliderHeadingII}
      html={entry?.sliderRichTextII}
    />
  {/if}

  {#if entry?.imageSliderIII && entry?.sliderHeadingIII}
    <AboutSlider images={entry?.imageSliderIII} headline={entry?.sliderHeadingIII} html={entry?.sliderRichTextIII} />
  {/if}

  {#if entry?.curriculumVitae}
    <Headline className="cv-headline span-xl" text="Working experience" />
    <CurriculumVitae items={entry.curriculumVitae} className="cv-list span-content" />
  {/if}
</div>

<style>
  @layer components {
    .hero-headline {
      font-family: var(--font-decorative);
      font-weight: var(--font-weight-extrabold);
      text-transform: uppercase;
      line-height: 0.85;
      font-size: min(12vw, 13.5rem);
      color: var(--color-neon-yellow);
      translate: 0 -1.75cap;
      margin-block-end: -1.25cap;
    }

    .hero-copy-grid {
      display: grid;
      grid-template-columns: repeat(12, minmax(0, 1fr));
    }
  }

  @layer utilities {
    .about-content :global(.hero-image) {
      position: absolute;
      inset-inline: 0;
      inset-block-start: 0;
      z-index: 10;
    }

    .about-content :global(.about-glass) {
      padding-inline: var(--spacing-fluid);
      position: relative;
      z-index: 20;
      margin-block-start: 16vw;
      padding-block-end: calc(var(--spacing) * 32);
    }

    .about-content :global(.hero-subline) {
      color: var(--color-white);
      font-size: var(--text-3xl);
      line-height: var(--text-3xl--line-height);
      max-inline-size: 65ch;

      @media (width >= 64rem) {
        grid-column: 2 / 10;
      }
    }

    .about-content :global(.hero-richtext) {
      margin-block-start: calc(var(--spacing) * 12);
      gap: var(--spacing-fluid);
      color: var(--color-white);
      max-inline-size: 65ch;

      @media (width >= 48rem) {
        columns: 2;
      }

      @media (width >= 64rem) {
        grid-column: 2 / 10;
      }
    }

    .about-content :global(.slider-section),
    .about-content :global(.cv-list) {
      z-index: 10;
    }

    .about-content :global(.cv-list) {
      content-visibility: auto;
      contain-intrinsic-block-size: auto 48rem;
    }

    .about-content :global(.cv-headline) {
      z-index: 10;
      padding-block-end: calc(var(--spacing) * 12);
    }
  }
</style>
