<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import Image, { type Asset } from "#lib/components/media/Image.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import KanjiTag from "#lib/components/diary/KanjiTag.svelte";
  import InkRule from "#lib/components/diary/InkRule.svelte";
  import HandNote from "#lib/components/diary/HandNote.svelte";
  import Hanko from "#lib/components/diary/Hanko.svelte";
  import { jp } from "#lib/data/japanese.js";
  import { parseCoverTitle } from "#lib/components/home/home-content.js";

  /**
   * The book cover: brush title over a thick brushed rule, the tall vertical
   * 制作の旅日記 banner crossing title and plate, and the CMS hero image
   * printed as ink on paper.
   */
  type HomeCoverProps = {
    compName?: string;
    className?: string;
    customTitle?: string;
    description?: string;
    heroImage?: Asset;
    blurb?: string;
    nextId: string;
  };

  const {
    compName = "HomeCover",
    className,
    customTitle,
    description,
    heroImage,
    blurb,
    nextId
  }: HomeCoverProps = $props();

  let title = $derived(parseCoverTitle(customTitle));
  let caption = $derived(heroImage?.caption?.trim() || undefined);
</script>

<section
  class={cx("home-cover", className)}
  data-comp={compName}
  data-has-plate={heroImage ? "" : undefined}
  aria-labelledby="home-cover-title"
  style:--cover-fit={title.fit}
>
  <p class="cover-kicker">
    <span>A portfolio in four chapters</span>
    <span class="kicker-rule" aria-hidden="true"></span>
    <span>Design · Code · Photography</span>
  </p>

  <div class="cover-title-box">
    <h1 class="cover-title" id="home-cover-title">
      {#each title.lines as line, i (i)}{i > 0 ? " " : ""}<span class="cover-line">{line}</span>{/each}
    </h1>
  </div>

  <div class="cover-tag-slot">
    <KanjiTag text={jp.title} label="Seisaku no tabi nikki: a travel diary of making" size="xl" className="cover-tag" />
  </div>

  <InkRule weight="thick" className="cover-rule" />

  <div class="cover-byline">
    <p class="cover-subtitle">A Design &amp; Code Travel Diary</p>
    <p class="cover-author">Words, pixels &amp; photographs by David Hellmann</p>
  </div>

  {#if heroImage}
    <figure class="cover-plate">
      <span class="plate-paper" aria-hidden="true"></span>
      <Image
        className="plate-image"
        image={heroImage}
        lazy={false}
        fetchPriority="high"
        preload={true}
        sizes="(min-width: 64rem) 58vw, 100vw"
      />
      {#if caption}
        <figcaption class="plate-caption">
          <HandNote tag="span" size="sm" arrow="up">{caption}</HandNote>
        </figcaption>
      {/if}
    </figure>
  {/if}

  {#if description}
    <RichText className="cover-intro" html={description} />
  {/if}

  <div class="cover-imprint">
    <Hanko text={jp.monogram} size="sm" className="cover-hanko" />
    {#if blurb}<p class="cover-blurb">{blurb}</p>{/if}
    <a class="cover-next" href={`#${nextId}`}>
      <HandNote tag="span" size="lg" arrow="down">Turn the page</HandNote>
    </a>
  </div>
</section>

<style>
  @layer components {
    .home-cover {
      --cover-max: 15.5rem;

      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      column-gap: clamp(0.75rem, 2.5vw, 2rem);
      align-items: start;
      padding-block: clamp(1rem, 3vw, 2.5rem) clamp(2rem, 5vw, 4.5rem);
      color: var(--color-ink);
    }

    /* ── Top line ─────────────────────────────────────────────────────── */
    .cover-kicker {
      grid-column: 1 / -1;
      grid-row: 1;
      display: flex;
      align-items: center;
      gap: 0.9em;
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
      margin-block-end: clamp(1rem, 2.5vw, 2rem);

      & > :last-child {
        display: none;
      }

      @media (width >= 40rem) {
        & > :last-child {
          display: inline;
        }
      }
    }

    .kicker-rule {
      flex: 1 1 auto;
      block-size: var(--rule-hair);
      background-color: currentColor;
      display: none;

      @media (width >= 40rem) {
        display: block;
      }
    }

    /* ── Title ────────────────────────────────────────────────────────── */
    .cover-title-box {
      grid-column: 1;
      grid-row: 2;
      container-type: inline-size;
      min-inline-size: 0;
    }

    .cover-title {
      font-family: var(--font-display);
      font-weight: 900;
      text-transform: uppercase;
      /* The longest word always fits its column (≈0.6em per glyph in Londrina). */
      font-size: min(var(--cover-max), calc(100cqi / (var(--cover-fit) * 0.6)));
      line-height: 0.84;
      letter-spacing: 0.005em;
      overflow-wrap: anywhere;
      hyphens: manual;
      text-wrap: balance;
      margin-block-end: -0.04em;
    }

    .cover-line {
      display: block;
    }

    /* ── Vertical banner: zero-height slot so it never stretches the rows ── */
    .cover-tag-slot {
      grid-column: 2;
      grid-row: 2;
      block-size: 0;
      position: relative;
      z-index: 2;
      margin-block-start: -0.75rem;
    }

    /* ── Brushed rule ─────────────────────────────────────────────────── */
    .cover-title-box,
    .cover-byline {
      position: relative;
      z-index: 1;
    }

    /* ── Byline ───────────────────────────────────────────────────────── */
    .cover-byline {
      grid-column: 1;
      grid-row: 4;
      padding-block: clamp(1rem, 2vw, 1.75rem) clamp(1.5rem, 3vw, 2.5rem);
    }

    .cover-subtitle {
      font-size: var(--text-lg);
      font-weight: 900;
      line-height: 1.05;
      letter-spacing: 0.035em;
      text-transform: uppercase;
      text-wrap: balance;
    }

    .cover-author {
      margin-block-start: 0.85em;
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
    }

    /* ── Plate: the hero image printed as ink on paper ────────────────── */
    .cover-plate {
      --plate-offset: clamp(0.875rem, 3.5vw, 3rem);

      grid-column: 1 / -1;
      grid-row: 5;
      position: relative;
      display: grid;
      margin: 0 0 clamp(1.5rem, 4vw, 2.5rem);
      padding: 0 0 var(--plate-offset) var(--plate-offset);
    }

    /* Torn sand-coloured paper under the print (collage). The print is
       multiplied onto it, so its light areas pick up the sand tone. */
    .plate-paper {
      position: absolute;
      inset: calc(var(--plate-offset) * 2.6) calc(var(--plate-offset) * 2.2) 0 0;
      background-color: var(--color-sand);
      pointer-events: none;
      clip-path: polygon(
        0 3%,
        12% 0,
        31% 2.5%,
        55% 0.5%,
        78% 3%,
        100% 0,
        98.5% 26%,
        100% 58%,
        98% 100%,
        70% 97.5%,
        44% 100%,
        19% 97%,
        0 100%,
        1.5% 64%,
        0 31%
      );
    }

    .plate-caption {
      grid-row: 2;
      justify-self: end;
      max-inline-size: 28ch;
      padding-block-start: 0.75rem;
      text-align: end;
    }

    /* ── Imprint ──────────────────────────────────────────────────────── */
    .cover-imprint {
      grid-column: 1 / -1;
      grid-row: 7;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.75rem 1rem;
      margin-block-start: clamp(2rem, 5vw, 4rem);
      padding-block-start: 1rem;
      border-block-start: var(--rule-hair) solid var(--color-ink);
    }

    .cover-blurb {
      flex: 1 1 14rem;
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-wider);
      text-transform: uppercase;
    }

    .cover-next {
      margin-inline-start: auto;
      color: inherit;
      text-decoration: none;

      &:hover {
        text-decoration: underline;
        text-underline-offset: 0.2em;
      }
    }

    /* ── Wide: an asymmetric 12-column cover ──────────────────────────── */
    @media (width >= 64rem) {
      .home-cover {
        grid-template-columns: repeat(12, minmax(0, 1fr));
        column-gap: var(--col-gap);
      }

      .cover-title-box {
        grid-column: 1 / 11;
      }

      .cover-tag-slot {
        grid-column: 12 / 13;
        justify-self: end;
        margin-block-start: -1.75rem;
      }

      .cover-byline {
        grid-column: 1 / 6;
        padding-block-end: 1.5rem;
      }

      .cover-plate {
        grid-column: 6 / 13;
        grid-row: 4 / 7;
        margin-block: clamp(1.75rem, 2.5vw, 2.5rem) 0;
      }

      .cover-imprint {
        grid-row: 7;
      }
    }

    @media (width >= 96rem) {
      .home-cover {
        --cover-max: 17rem;
      }
    }
  }

  @layer utilities {
    .home-cover :global(.cover-rule) {
      grid-column: 1 / -1;
      grid-row: 3;
      position: relative;
      z-index: 0;
      margin-block-start: clamp(0.5rem, 1.25vw, 1rem);
    }

    .home-cover :global(.plate-image) {
      grid-area: 1 / 1;
      position: relative;
      display: block;
      inline-size: 100%;
      block-size: auto;
      aspect-ratio: 4 / 3;
      /* print the photograph as ink: grayscale, punchy, multiplied onto paper */
      filter: grayscale(1) contrast(1.28) brightness(1.06);
      mix-blend-mode: multiply;

      @media (width >= 64rem) {
        aspect-ratio: 3 / 2;
      }
    }

    .home-cover :global(.cover-intro) {
      grid-column: 1 / -1;
      grid-row: 6;
      max-inline-size: var(--measure);
      font-size: var(--text-base);
      line-height: var(--leading-relaxed);

      @media (width >= 64rem) {
        grid-column: 1 / 6;
        grid-row: 5;
        padding-inline-end: clamp(0rem, 2vw, 2rem);
      }
    }

    .home-cover :global(.cover-intro :is(p, li)) {
      text-wrap: pretty;
    }

    .home-cover :global(.cover-intro a) {
      color: inherit;
      text-decoration-thickness: 1.5px;
      text-underline-offset: 0.2em;
    }

    .home-cover :global(.cover-intro > :first-child::first-letter) {
      font-weight: 800;
    }
  }
</style>
