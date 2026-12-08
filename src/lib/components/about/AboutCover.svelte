<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import { jp } from "#lib/data/japanese.js";
  import type { ImageAsset } from "#lib/types/content.js";
  import KanjiTag from "#lib/components/diary/KanjiTag.svelte";
  import InkRule from "#lib/components/diary/InkRule.svelte";
  import HandNote from "#lib/components/diary/HandNote.svelte";
  import Image from "#lib/components/media/Image.svelte";
  import RichText from "#lib/components/text/RichText.svelte";

  /**
   * About opener, laid out like a book cover: vertical 自己紹介 banner, brush caps
   * title, brushed rule, lead text, and the portrait printed as an ink plate.
   */
  type AboutCoverProps = {
    compName?: string;
    className?: string;
    /** CMS title; `$` marks a line break. */
    title: string;
    kicker?: string;
    lead?: string;
    image?: ImageAsset;
    note?: string;
  };

  const {
    compName = "AboutCover",
    className,
    title,
    kicker = "About · The author’s page",
    lead,
    image,
    note = "that’s me, probably with a coffee"
  }: AboutCoverProps = $props();

  let lines = $derived(
    title
      .split("$")
      .map((line) => line.trim())
      .filter(Boolean)
  );
</script>

<header class={cx("about-cover fluid-grid", className)} data-comp={compName}>
  <div class="cover-text">
    <span class="cover-tag" aria-hidden="true">
      <KanjiTag text={jp.about} size="xl" />
    </span>

    <div class="cover-title-wrap">
      <p class="cover-kicker">{kicker}</p>
      <h1 class="cover-title">
        {#each lines as line, index (`${line}-${index}`)}
          <span class="cover-line">{line}</span>
        {/each}
      </h1>
      <InkRule weight="thick" className="cover-rule" />
      {#if lead}
        <RichText className="cover-lead" html={lead} />
      {/if}
    </div>
  </div>

  {#if image?.url}
    <figure class="cover-portrait">
      <div class="cover-frame">
        <Image
          className="cover-image"
          {image}
          lazy={false}
          preload={true}
          fetchPriority="high"
          sizes="(min-width: 64rem) 34vw, (min-width: 40rem) 60vw, 92vw"
        />
      </div>
      <figcaption class="cover-caption">
        <span class="cover-plate" aria-hidden="true">Pl. 01</span>
        <HandNote tag="span" size="lg" arrow="up" className="cover-note">{note}</HandNote>
      </figcaption>
    </figure>
  {/if}
</header>

<style>
  @layer components {
    .about-cover {
      row-gap: clamp(2.5rem, 6vw, 4rem);
      align-items: end;
    }

    .cover-text {
      grid-column: content;
      display: flex;
      align-items: flex-start;
      gap: clamp(0.75rem, 2vw, 2rem);
      min-inline-size: 0;

      @media (width >= 64rem) {
        grid-column: col-1 / span 7;
        grid-row: 1;
        align-self: start;
      }
    }

    .cover-tag {
      display: flex;
      flex: none;
    }

    .cover-title-wrap {
      container-type: inline-size;
      flex: 1 1 auto;
      min-inline-size: 0;
    }

    .cover-kicker {
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
      margin-block-end: 1em;
    }

    .cover-title {
      font-family: var(--font-display);
      font-weight: 900;
      text-transform: uppercase;
      line-height: 0.86;
      letter-spacing: 0.005em;
      font-size: clamp(2.75rem, 15cqi, 10rem);
      overflow-wrap: anywhere;
      hyphens: manual;
      text-wrap: balance;
    }

    .cover-line {
      display: block;
    }

    .cover-portrait {
      grid-column: content;
      margin: 0;

      @media (width >= 40rem) {
        grid-column: col-4 / span 9;
      }

      @media (width >= 64rem) {
        grid-column: col-9 / span 4;
        grid-row: 1;
      }
    }

    .cover-frame {
      padding: clamp(0.5rem, 1.2vw, 1rem);
      border: var(--rule-thin) solid var(--color-ink);
      background-color: var(--color-paper);
    }

    .cover-caption {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 1rem;
      margin-block-start: 0.75rem;
    }

    .cover-plate {
      font-size: var(--text-xs);
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      letter-spacing: 0.02em;
      padding-block-start: 0.35em;
    }
  }

  @layer utilities {
    .about-cover :global(.cover-rule) {
      margin-block-start: clamp(1rem, 2.5vw, 2rem);
      max-inline-size: 28rem;
    }

    .about-cover :global(.cover-lead) {
      margin-block-start: clamp(1.25rem, 3vw, 2.5rem);
      max-inline-size: 36ch;
      font-size: var(--text-lg);
      line-height: var(--leading-snug);
      font-weight: 500;
    }

    /* The portrait as an ink print: grayscale, high contrast, square corners. */
    .about-cover :global(.cover-image) {
      display: block;
      aspect-ratio: 4 / 5;
      block-size: auto;
      filter: grayscale(1) contrast(1.3) brightness(1.04);
    }

    .about-cover :global(.cover-note) {
      text-align: end;
      max-inline-size: 16rem;
      rotate: -2deg;
    }
  }
</style>
