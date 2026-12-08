<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import InkIllustration from "#lib/components/diary/InkIllustration.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import KanjiTag from "#lib/components/diary/KanjiTag.svelte";
  import PageBand from "#lib/components/diary/PageBand.svelte";
  import HandNote from "#lib/components/diary/HandNote.svelte";
  import Hanko from "#lib/components/diary/Hanko.svelte";
  import { jp } from "#lib/data/japanese.js";
  import { parseCoverTitle } from "#lib/components/home/home-content.js";

  /**
   * The book cover: brush title over a thick brushed rule, the tall vertical
   * 制作の旅日記 banner crossing title and plate, and the ink drawing of the
   * desk as the cover art, collaged onto torn sand paper.
   */
  type HomeCoverProps = {
    compName?: string;
    className?: string;
    customTitle?: string;
    description?: string;
    blurb?: string;
    nextId: string;
  };

  const { compName = "HomeCover", className, customTitle, description, blurb, nextId }: HomeCoverProps = $props();

  let title = $derived(parseCoverTitle(customTitle));

  /** Glide to the next spread instead of jumping; respects reduced motion. */
  const turnPage = (event: MouseEvent) => {
    const target = document.getElementById(nextId);
    if (!target) return;
    event.preventDefault();
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
  };
</script>

<section
  class={cx("home-cover fluid-grid", className)}
  data-comp={compName}
  data-has-plate=""
  aria-labelledby="home-cover-title"
  style:--cover-fit={title.fit}
>
  <PageBand className="cover-band">
    <div class="cover-top span-content">
      <p class="cover-kicker">
        <span>Portfolio · four chapters</span>
        <span>Design · Code · Photography</span>
      </p>

      <div class="cover-title-box">
        <h1 class="cover-title" id="home-cover-title">
          {#each title.lines as line, i (i)}{i > 0 ? " " : ""}<span class="cover-line">{line}</span>{/each}
        </h1>
      </div>

      <div class="cover-tag-slot">
        <KanjiTag text={jp.title} label="Seisaku nōto: notes on making" size="xl" className="cover-tag" />
      </div>
    </div>
  </PageBand>

  <div class="cover-body span-content">
    <div class="cover-text">
      <p class="cover-subtitle">A Design &amp; Code Notebook</p>
      <p class="cover-author">Words, pixels &amp; photographs by David Hellmann</p>
      {#if description}
        <RichText className="cover-intro" html={description} />
      {/if}
    </div>

    <figure class="cover-plate">
      <span class="plate-paper" aria-hidden="true"></span>
      <InkIllustration
        className="plate-image"
        name="cover-desk"
        alt="Ink drawing of a desk: an open laptop with code, a mechanical keyboard, a camera, a sketchbook with wireframes, a coffee, a plant and a desk lamp."
        priority
        sizes="(min-width: 64rem) 46vw, 92vw"
      />
    </figure>

    <div class="cover-imprint">
      <Hanko text={jp.monogram} size="sm" className="cover-hanko" />
      {#if blurb}<p class="cover-blurb">{blurb}</p>{/if}
      <a class="cover-next" href={`#${nextId}`} onclick={turnPage}>
        <HandNote tag="span" size="lg" arrow="down">Turn the page</HandNote>
      </a>
    </div>
  </div>
</section>

<style>
  @layer components {
    /* Two parts: the black band (kicker, title, banner) and the white body
       (notebook text, desk drawing, imprint), each on the same column grid. */
    .home-cover {
      --cover-max: 15.5rem;

      padding-block-end: clamp(2rem, 5vw, 4.5rem);
      color: var(--color-ink);
    }

    .cover-top,
    .cover-body {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      column-gap: clamp(0.75rem, 2.5vw, 2rem);
      align-items: start;
    }

    .cover-body {
      padding-block-start: clamp(1.5rem, 4vw, 3.5rem);
    }

    /* ── Top line ─────────────────────────────────────────────────────── */
    .cover-kicker {
      grid-column: 1 / -1;
      grid-row: 1;
      display: flex;
      align-items: center;
      justify-content: space-between;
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
      overflow-wrap: break-word;
      hyphens: manual;
      text-wrap: balance;
      margin-block-end: -0.04em;
    }

    .cover-line {
      display: block;
    }

    /* ── Vertical banner beside the title ── */
    .cover-tag-slot {
      grid-column: 2;
      grid-row: 2;
      align-self: end;
    }

    /* ── Subtitle, byline and intro: one block, centred against the plate on wide ── */
    .cover-text {
      grid-column: 1 / -1;
      grid-row: 1;
      display: grid;
      align-content: center;
      padding-block: clamp(1.25rem, 2.5vw, 2rem) clamp(1.75rem, 3.5vw, 2.75rem);
    }

    .cover-subtitle {
      font-size: clamp(var(--text-2xl), 3.4vw, var(--text-5xl));
      font-weight: 900;
      line-height: 0.98;
      letter-spacing: 0.01em;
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
      grid-row: 2;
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

    /* ── Imprint ──────────────────────────────────────────────────────── */
    .cover-imprint {
      grid-column: 1 / -1;
      grid-row: 3;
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
      .cover-top,
      .cover-body {
        grid-template-columns: repeat(12, minmax(0, 1fr));
        column-gap: var(--col-gap);
      }

      .cover-title-box {
        grid-column: 1 / 11;
      }

      .cover-tag-slot {
        grid-column: 12 / 13;
        justify-self: end;
      }

      .cover-text {
        grid-column: 1 / 6;
        align-self: center;
        padding-block: clamp(1.75rem, 2.5vw, 2.5rem) clamp(2.5rem, 4vw, 4rem);
        padding-inline-end: clamp(0rem, 1.5vw, 1.5rem);
      }

      .cover-plate {
        grid-column: 6 / 13;
        grid-row: 1;
        margin-block: clamp(1.75rem, 2.5vw, 2.5rem) 0;
      }

      .cover-imprint {
        grid-row: 2;
      }
    }

    @media (width >= 96rem) {
      .home-cover {
        --cover-max: 17rem;
      }
    }
  }

  @layer utilities {
    .home-cover :global(.plate-image) {
      grid-area: 1 / 1;
      position: relative;
      inline-size: min(100%, 40rem);
      justify-self: center;
    }

    .home-cover :global(.cover-intro) {
      margin-block-start: clamp(1.5rem, 2.5vw, 2.25rem);
      max-inline-size: var(--measure);
      font-size: var(--text-lg);
      line-height: var(--leading-normal);
    }

    .home-cover :global(.cover-intro :is(p, li)) {
      text-wrap: pretty;
    }

    .home-cover :global(.cover-intro a) {
      color: inherit;
      text-decoration-thickness: 1.5px;
      text-underline-offset: 0.2em;
    }
  }
</style>
