<script lang="ts">
  import type { PageProps } from "./$types";
  import Seo from "#lib/components/seo/Seo.svelte";
  import Headline from "#lib/components/text/Headline.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import Image from "#lib/components/media/Image.svelte";
  import Glass from "#lib/components/decorative/Glass.svelte";
  import GridBentoWork from "#lib/components/containers/GridBentoWork.svelte";
  import { useFullWidthText } from "#lib/actions/action.fullWidthText.js";
  import { useSplitText } from "#lib/actions/action.splitText.js";
  import { useWaypoint } from "#lib/actions/action.waypoint.js";
  import type { ComponentProps } from "svelte";
  import CardBlog from "#lib/components/cards/Blog.svelte";
  import CardPhotos from "#lib/components/cards/Photos.svelte";

  let { data }: PageProps = $props();
  let entry = $derived(data.entry);
  let blogEntries = $derived(data.blogEntries);
  let workEntries = $derived(data.workEntries);
  let photoEntries = $derived(data.photoEntries);
</script>

{#if entry?.seomatic}
  <Seo seo={entry.seomatic} />
{/if}

<main class="home-main stack-24">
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

  <div class="fluid-grid">
    <Glass preset="glass-home" className="home-glass span-popout">
      {#if entry?.customTitle}
        <h1 data-split-text class="hero-headline" use:useSplitText={{ direction: "fromTop" }}>
          {#each entry.customTitle.split("$") as line, index (`${line}-${index}`)}
            {#if index > 0}<br />{/if}
            {line}
          {/each}
        </h1>
      {/if}

      {#if entry?.description}
        <div use:useWaypoint={{ delay: 600 }} data-waypoint class="hero-copy-grid">
          <RichText data-waypoint-target className="is-fadeInUp span-content hero-richtext" html={entry?.description} />
        </div>
      {/if}
    </Glass>
  </div>

  {#if blogEntries}
    <div class="fluid-grid">
      <div class="big-text-wrapper span-full" aria-hidden="true">
        <div class="big-text" use:useFullWidthText><span>writing</span></div>
      </div>
      <Headline className="big-text-overlay span-lg" text="blog." />

      <div class="blog-cards span-content" use:useWaypoint data-waypoint>
        {#each blogEntries as entry, i (entry.id)}
          {#if entry?.title && entry?.url && entry?.postDate && entry.category[0]?.title}
            <!--TODO: fix typing-->
            <CardBlog
              className="is-zoomInUp"
              headline={entry.title}
              url={entry?.url}
              postDate={entry?.postDate}
              categoryTitle={entry.category[0].title}
              theme={(["high", "middle", "low"][i] || "default") as ComponentProps<typeof CardBlog>["theme"]}
              size="large"
            />
          {/if}
        {/each}
      </div>
    </div>
  {/if}

  {#if workEntries}
    <div class="fluid-grid">
      <div class="big-text-wrapper span-full" aria-hidden="true">
        <div class="big-text" use:useFullWidthText><span>working</span></div>
      </div>
      <Headline className="big-text-overlay span-lg" text="work." />
      <GridBentoWork className="work-bento-grid span-content" entries={workEntries} />
    </div>
  {/if}

  {#if photoEntries}
    <div class="fluid-grid">
      <div class="big-text-wrapper span-full" aria-hidden="true">
        <div class="big-text" use:useFullWidthText><span>shooting</span></div>
      </div>
      <Headline className="big-text-overlay span-lg" text="photos." />
      <div class="photos-cards span-content" use:useWaypoint data-waypoint>
        {#each photoEntries as entry (entry.id)}
          {#if entry?.title && entry?.url && entry?.image}
            <CardPhotos className="is-zoomInUp" headline={entry.title} url={entry?.url} image={entry?.image[0]} />
          {/if}
        {/each}
      </div>
    </div>
  {/if}
</main>

<style>
  @layer components {
    .home-main {
      inline-size: 100%;
      margin-inline: auto;
      position: relative;
      z-index: 10;
      padding-block-start: calc(var(--spacing) * 40);
      overflow: auto;

      @media (width >= 64rem) {
        max-inline-size: min(calc(100% - 4vw), 2000px);
        padding-block-start: calc(var(--spacing) * 80);
      }

      &::after {
        content: "";
        isolation: isolate;
        background-color: var(--color-neutral-900);
        box-shadow:
          rgba(255, 255, 255, 1) 0 0 0 0,
          rgba(255, 255, 255, 1) 0 0 0 1px,
          rgba(0, 0, 0, 0) 0 0 0 0;
        position: fixed;
        inset-block-start: 0;
        block-size: 100dvh;
        z-index: -1;
        inline-size: 100%;
        inset-inline-start: 50%;
        translate: -50% 0;

        @media (width >= 64rem) {
          max-inline-size: min(calc(100% - 4vw), 2000px);
        }
      }
    }

    .hero-headline {
      font-family: var(--font-decorative);
      font-weight: var(--font-weight-extrabold);
      line-height: 0.85;
      font-size: min(12vw, 13.5rem);
      color: var(--color-neon-green);
      translate: 0 -1.75cap;
      margin-block-end: -1.25cap;
    }

    .hero-copy-grid {
      display: grid;
      grid-template-columns: repeat(12, minmax(0, 1fr));
    }

    .big-text-wrapper {
      padding-inline: calc(var(--spacing) * 4);
      margin-block-start: calc(var(--spacing) * -48);
      z-index: 20;
      pointer-events: none;
    }

    .big-text {
      text-transform: uppercase;
      font-weight: var(--font-weight-extrabold);
      font-family: var(--font-decorative);
      background-image: linear-gradient(
        to bottom,
        color-mix(in oklch, var(--color-neutral-400) 10%, transparent),
        color-mix(in oklch, var(--color-neutral-700) 5%, transparent)
      );
      padding-block: calc(var(--spacing) * 12);
      opacity: 0.7;
      color: transparent;
      background-clip: text;
      -webkit-background-clip: text;
      text-align: center;
      translate: 0 100%;
    }

    .blog-cards {
      display: grid;
      grid-template-columns: repeat(1, minmax(0, 1fr));
      gap: var(--spacing-fluid);
      padding-block-end: calc(var(--spacing) * 8);
      margin-block: calc(var(--spacing) * -6) calc(var(--spacing) * 16);
      z-index: 10;
      content-visibility: auto;
      contain-intrinsic-block-size: auto 60rem;
    }

    .photos-cards {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: calc(var(--spacing) * 8);
      padding: calc(var(--spacing) * 6);
      margin-block: calc(var(--spacing) * -12) calc(var(--spacing) * 18);
      z-index: 10;
      align-items: center;
      /* No content-visibility: its paint containment clips the polaroid shadows. */

      @media (width >= 64rem) {
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }
    }
  }

  @layer utilities {
    .home-main :global(.hero-image) {
      position: absolute;
      inset-inline: 0;
      inset-block-start: 0;
      z-index: 10;
    }

    .home-main :global(.home-glass) {
      padding-inline: var(--spacing-fluid);
      position: relative;
      z-index: 20;
      margin-block-start: 16vw;
      padding-block-end: calc(var(--spacing) * 32);
    }

    .home-main :global(.hero-richtext) {
      color: var(--color-white);
      font-size: var(--text-3xl);
      line-height: var(--text-3xl--line-height);
      max-inline-size: 65ch;

      @media (width >= 64rem) {
        grid-column: 2 / 10;
      }
    }

    .home-main :global(.big-text-overlay) {
      z-index: 30;
      color: var(--color-neutral-700);
      margin-block-start: calc(var(--spacing) * -16);
      padding-block-start: calc(var(--spacing) * 4);
      translate: 0 -100%;
      font-size: var(--text-4xl);
      line-height: var(--text-4xl--line-height);

      @media (width >= 40rem) {
        padding-block-start: 0;
        margin-block-start: calc(var(--spacing) * -6);
      }

      @media (width >= 64rem) {
        margin-block-start: calc(var(--spacing) * 12);
      }
    }

    .home-main :global(.work-bento-grid) {
      padding-block-end: calc(var(--spacing) * 8);
      margin-block: calc(var(--spacing) * -6) calc(var(--spacing) * 16);
      z-index: 10;
      /* No content-visibility: its paint containment clips the card rings at the edges. */
    }
  }
</style>
