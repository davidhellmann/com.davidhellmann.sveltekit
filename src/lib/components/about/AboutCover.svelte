<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import { jp } from "#lib/data/japanese.js";
  import { cleanTitle } from "#lib/components/blog/diary.js";
  import type { ImageAsset } from "#lib/types/content.js";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import Image from "#lib/components/media/Image.svelte";
  import RichText from "#lib/components/text/RichText.svelte";

  /**
   * About opener, built like the Work, Blog and Photos openers: eyebrow, large
   * title over the kanji watermark and the lead on the left; the portrait on a
   * tilted sheet on the right, in its own proportions.
   */
  type AboutCoverProps = {
    compName?: string;
    className?: string;
    /** CMS title; `$` marks a line break and reads here as one line. */
    title: string;
    kicker?: string;
    lead?: string;
    image?: ImageAsset;
    /** Optional caption under the portrait (from the CMS asset). */
    note?: string;
  };

  const {
    compName = "AboutCover",
    className,
    title,
    kicker = "About · Design, code & photography",
    lead,
    image,
    note
  }: AboutCoverProps = $props();

  const heading = $derived(cleanTitle(title) || "About");
</script>

<header class={cx("about-cover", className)} data-comp={compName}>
  <div class="spread" data-art={image?.url ? "" : undefined}>
    <div class="text">
      <SectionTitle tag="h1" title={heading} jp={jp.about} {kicker} size="xl" />
      {#if lead}
        <RichText className="cover-lead" html={lead} />
      {/if}
    </div>

    {#if image?.url}
      <figure class="cover-portrait">
        <div class="cover-frame ink-sheet">
          <Image
            className="cover-image"
            {image}
            lazy={false}
            preload={true}
            fetchPriority="high"
            sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 60vw, 92vw"
          />
        </div>
        {#if note}
          <figcaption class="cover-caption">{note}</figcaption>
        {/if}
      </figure>
    {/if}
  </div>
</header>

<style>
  @layer components {
    .spread {
      display: grid;
      gap: clamp(2.5rem, 5vw, 4rem) var(--col-gap);

      @media (width >= 64rem) {
        &[data-art] {
          grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
          align-items: center;
        }
      }
    }

    .text {
      display: grid;
      gap: clamp(1.25rem, 2.5vw, 2rem);
      justify-items: start;
      min-inline-size: 0;
    }

    .cover-portrait {
      display: grid;
      gap: 1rem;
      justify-self: end;
      inline-size: 100%;
      max-inline-size: 26rem;
      margin: 0;
    }

    .cover-caption {
      justify-self: end;
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
    }
  }

  @layer utilities {
    .about-cover :global(.cover-lead) {
      max-inline-size: var(--measure);
      font-size: var(--text-xl);
      line-height: var(--leading-snug);
    }

    /* The portrait in black and white, uncropped. */
    .about-cover :global(.cover-image) {
      display: block;
      inline-size: 100%;
      block-size: auto;
      filter: grayscale(1) contrast(1.15);
    }
  }
</style>
