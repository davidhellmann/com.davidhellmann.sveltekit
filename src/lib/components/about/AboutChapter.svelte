<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import { jp } from "#lib/data/japanese.js";
  import { useWaypoint } from "#lib/actions/action.waypoint.js";
  import type { ImageAsset } from "#lib/types/content.js";
  import RunningHead from "#lib/components/diary/RunningHead.svelte";
  import NumberDot from "#lib/components/diary/NumberDot.svelte";
  import Image from "#lib/components/media/Image.svelte";
  import RichText from "#lib/components/text/RichText.svelte";

  /**
   * One About chapter (the CMS image sliders): title and copy set as a book page,
   * followed by its photographs as numbered plates on a strict grid.
   */
  type AboutChapterProps = {
    compName?: string;
    className?: string;
    /** 1-based chapter number. */
    index: number;
    heading: string;
    html?: string;
    images?: (ImageAsset | undefined)[] | null;
    folio?: number;
  };

  const { compName = "AboutChapter", className, index, heading, html, images, folio }: AboutChapterProps = $props();

  const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

  let roman = $derived(ROMAN[index - 1] ?? String(index));
  let headingId = $derived(`about-chapter-${index}`);
  let plates = $derived(
    (images ?? []).filter((image): image is ImageAsset => Boolean(image?.url && image.width && image.height))
  );
</script>

<section class={cx("about-chapter fluid-grid", className)} data-comp={compName} aria-labelledby={headingId}>
  <RunningHead
    className="chapter-head"
    verso={index % 2 === 0}
    section={`Chapter ${roman}`}
    jp={jp.titleShort}
    {folio}
  />

  <div class="chapter-title-wrap">
    <p class="chapter-kicker">Chapter {roman}</p>
    <h2 class="chapter-title" id={headingId}>{heading}</h2>
  </div>

  {#if html}
    <RichText className="chapter-text" {html} />
  {/if}

  {#if plates.length}
    <ol class="plates" use:useWaypoint={{ staggeringDelay: 60 }} data-waypoint>
      {#each plates as image, plateIndex (image.id ?? plateIndex)}
        {@const landscape = (image.width ?? 0) > (image.height ?? 0)}
        <li class="plate is-fadeInUp" data-orientation={landscape ? "landscape" : "portrait"} data-waypoint-target>
          <figure class="plate-figure">
            <Image
              className="plate-image"
              {image}
              sizes={landscape
                ? "(min-width: 80rem) 30vw, (min-width: 48rem) 46vw, 92vw"
                : "(min-width: 80rem) 15vw, (min-width: 48rem) 23vw, 46vw"}
            />
            <figcaption class="plate-caption" aria-hidden="true">
              <NumberDot n={plateIndex + 1} size="sm" />
              <span class="plate-label">Pl. {roman}.{plateIndex + 1}</span>
            </figcaption>
          </figure>
        </li>
      {/each}
    </ol>
  {/if}
</section>

<style>
  @layer components {
    .about-chapter {
      row-gap: clamp(1.75rem, 4vw, 3rem);
      content-visibility: auto;
      contain-intrinsic-block-size: auto 60rem;
    }

    .chapter-title-wrap {
      grid-column: content;
      min-inline-size: 0;

      @media (width >= 64rem) {
        grid-column: col-1 / span 5;
        grid-row: 2;
      }
    }

    .chapter-kicker {
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
      margin-block-end: 0.6em;
    }

    .chapter-title {
      font-family: var(--font-display);
      font-weight: 900;
      text-transform: uppercase;
      line-height: 0.86;
      letter-spacing: 0.005em;
      font-size: var(--text-4xl);
      overflow-wrap: anywhere;
      hyphens: manual;
    }

    .plates {
      grid-column: content;
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      grid-auto-flow: row dense;
      gap: clamp(1.25rem, 3vw, 2.5rem) var(--col-gap);
      align-items: start;

      @media (width >= 48rem) {
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }

      @media (width >= 80rem) {
        grid-template-columns: repeat(6, minmax(0, 1fr));
      }
    }

    .plate[data-orientation="landscape"] {
      grid-column: span 2;
    }

    .plate-figure {
      margin: 0;
    }

    .plate-caption {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-block-start: 0.6rem;
    }

    .plate-label {
      font-size: var(--text-xs);
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      letter-spacing: 0.02em;
    }
  }

  @layer utilities {
    .about-chapter :global(.chapter-head) {
      grid-column: content;
      padding-block-end: 0.75rem;
      border-block-end: var(--rule-hair) solid var(--color-pencil);
    }

    .about-chapter :global(.chapter-text) {
      grid-column: content;
      max-inline-size: var(--measure);

      @media (width >= 64rem) {
        grid-column: col-7 / span 6;
        grid-row: 2;
        align-self: end;
      }
    }

    /* Plates: square corners, printed in ink; colour comes back on hover. */
    .about-chapter :global(.plate-image) {
      display: block;
      block-size: auto;
      aspect-ratio: 3 / 4;
      /* Not a link: touch devices would never see colour, so grey only where hover exists. */
      @media (hover: hover) {
        filter: grayscale(1) contrast(1.05);
      }
    }

    .about-chapter :global(.plate[data-orientation="landscape"] .plate-image) {
      aspect-ratio: 3 / 2;
    }

    .about-chapter :global(.plate:hover .plate-image) {
      filter: none;
    }

    @media (prefers-reduced-motion: no-preference) {
      .about-chapter :global(.plate-image) {
        transition: filter 400ms var(--ease-out, ease-out);
      }
    }
  }
</style>
