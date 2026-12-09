<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { ComponentProps } from "svelte";
  import Image from "#lib/components/media/Image.svelte";
  import { toKanjiNumber } from "#lib/utils/kanjiNumber.js";
  import Time from "#lib/components/text/Time.svelte";
  import HandNote from "#lib/components/diary/HandNote.svelte";
  import { splitPhotoTitle } from "#lib/components/photos/photoTitle.js";
  import type { PlateAspect } from "#lib/components/photos/plates.js";

  /**
   * A photo collection as a book plate: the picture on white paper with a
   * caption underneath (date, title, camera) and an
   * optional handwritten aside. Photos stay in colour.
   */
  type CardPhotosProps = {
    compName?: string;
    className?: string;
    headline: string;
    url: string;
    image: ComponentProps<typeof Image>["image"];
    fetchPriority?: ComponentProps<typeof Image>["fetchPriority"];
    lazy?: boolean;
    preload?: boolean;
    sizes?: string;
    /** Number of photos in the collection, set like a folio. */
    count?: number;
    date?: unknown;
    gear?: string;
    /** Handwritten aside. Defaults to the parenthetical part of `headline`. */
    note?: string;
    aspect?: PlateAspect;
    /** `feature`: the large opener plate, with a bigger title. */
    layout?: "plate" | "feature";
    headingTag?: "h2" | "h3" | "h4";
    /** Let the surrounding `useWaypoint` holder fade this plate in. */
    waypoint?: boolean;
  };

  const {
    compName = "CardPhotos",
    className,
    headline,
    url,
    image,
    fetchPriority = "auto",
    lazy = true,
    preload = false,
    sizes = "(min-width: 64rem) 25vw, 50vw",
    count,
    date,
    gear,
    note,
    aspect = "portrait",
    layout = "plate",
    headingTag = "h3",
    waypoint = true
  }: CardPhotosProps = $props();

  const parts = $derived(splitPhotoTitle(headline));
  /** A bare ISO date in the title repeats the printed date line, so it is not shown again. */
  const aside = $derived.by(() => {
    const value = note ?? parts.note;
    return value && !/^\d{4}-\d{2}-\d{2}$/.test(value) ? value : undefined;
  });
</script>

{#if parts.title && url}
  <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
  <a
    href={url}
    class={cx("card-photos", className)}
    data-comp={compName}
    data-layout={layout}
    data-aspect={aspect}
    data-waypoint-target={waypoint ? "" : undefined}
  >
    {#if image}
      <div class="frame ink-sheet">
        <Image {image} {fetchPriority} {lazy} {preload} {sizes} decorative className="plate-image" />
        {#if count}
          <!-- Photo count on the print: Latin digits, the Japanese numeral on hover. -->
          <span class="count" aria-hidden="true">
            <span class="count-latin">{count}</span>
            <span class="count-jp" lang="ja">{toKanjiNumber(count)}</span>
          </span>
        {/if}
      </div>
    {/if}

    <div class="caption">
      {#if date}
        <Time timestamp={date} icon={false} className="plate-date" />
      {/if}
      <div class="title-row">
        <svelte:element this={headingTag} class="title">{parts.title}</svelte:element>
        {#if count}<span class="sr-only">, {count} photos</span>{/if}
      </div>

      {#if gear}<p class="gear">{gear}</p>{/if}

      {#if aside}
        <HandNote tag="span" size="sm" className="plate-note">{aside}</HandNote>
      {/if}
    </div>
  </a>
{/if}

<style>
  @layer components {
    .card-photos {
      display: flex;
      flex-direction: column;
      gap: clamp(1.75rem, 3vw, 2.5rem);
      color: var(--color-ink);
      text-decoration: none;
    }

    /* The photo lies on a tilted black sheet (.ink-sheet); hover tilts it a bit more. */
    .frame::before {
      transition: rotate 300ms var(--ease-out);
    }

    .card-photos :global(.plate-image) {
      display: block;
      inline-size: 100%;
      block-size: auto;
    }

    /* "natural" sets no ratio at all: the browser takes it from the image's width/height
       attributes, so the photo is never cropped (and lazy images are never squashed). */
    .card-photos:not([data-aspect="natural"]) :global(.plate-image) {
      aspect-ratio: var(--aspect-instagram);
    }

    [data-aspect="square"] :global(.plate-image) {
      aspect-ratio: 1 / 1;
    }

    [data-aspect="landscape"] :global(.plate-image) {
      aspect-ratio: 3 / 2;
    }

    [data-aspect="cinema"] :global(.plate-image) {
      aspect-ratio: 4 / 3;

      @media (width >= 48rem) {
        aspect-ratio: 21 / 9;
      }
    }

    /* Caption set in a little from the photo's edge. */
    .caption {
      display: grid;
      gap: 0.5rem;
      min-inline-size: 0;
      padding-inline-start: clamp(0.75rem, 2vw, 1.75rem);
    }

    .title-row {
      display: flex;
      align-items: baseline;
      gap: 0.6em;
      min-inline-size: 0;
    }

    .title {
      margin: 0;
      min-inline-size: 0;
      font-family: var(--font-display);
      font-size: var(--text-2xl);
      font-weight: 900;
      line-height: 0.9;
      letter-spacing: 0.005em;
      text-transform: uppercase;
      overflow-wrap: break-word;
    }

    /* Count label printed on the photo: black on a white, slightly torn tag.
       Latin and Japanese share one grid cell, so swapping never shifts anything. */
    .count {
      position: absolute;
      inset-block-end: clamp(0.6rem, 1.5vw, 1rem);
      inset-inline-start: clamp(0.6rem, 1.5vw, 1rem);
      display: grid;
      padding: 0.12em 0.32em 0.06em;
      background-color: var(--color-paper);
      color: var(--color-ink);
      font-family: var(--font-display);
      font-size: var(--text-xl);
      font-weight: 900;
      line-height: 1;
      font-variant-numeric: tabular-nums;
      rotate: -2deg;
      clip-path: polygon(0 6%, 100% 0, 98% 100%, 2% 95%);
    }

    .count-latin,
    .count-jp {
      grid-area: 1 / 1;
      justify-self: center;
      transition: opacity 200ms var(--ease-out);
    }

    .count-jp {
      font-family: var(--font-jp);
      font-size: 0.72em;
      align-self: center;
      opacity: 0;
    }

    .card-photos:is(:hover, :focus-visible) .count-latin {
      opacity: 0;
    }

    .card-photos:is(:hover, :focus-visible) .count-jp {
      opacity: 1;
    }

    /* Date above the title, camera below: both in the same small tracked caps,
       so the title is the only voice of its own. */
    .card-photos :global(.plate-date),
    .gear {
      justify-self: start;
      margin: 0;
      font-family: var(--font-body);
      font-size: var(--text-xs);
      font-weight: 700;
      line-height: var(--leading-snug);
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
    }

    .gear {
      color: var(--color-ink-soft);
    }

    .card-photos :global(.plate-note) {
      justify-self: start;
      margin-block-start: 0.15rem;
    }

    /* Feature plate: the opener, a larger title with the aside beside it. */
    [data-layout="feature"] {
      /* Date, title and camera stack on the left like every other card;
         only the handwritten aside sits beside them. */
      .caption {
        @media (width >= 48rem) {
          grid-template-columns: minmax(0, 1fr) auto;
          column-gap: var(--col-gap);

          & > :global(:not(.plate-note)) {
            grid-column: 1;
          }
        }
      }

      .title {
        font-size: var(--text-3xl);
      }

      :global(.plate-note) {
        @media (width >= 48rem) {
          grid-column: 2;
          grid-row: 1 / span 3;
          align-self: center;
        }
      }
    }

    .card-photos:hover,
    .card-photos:focus-visible {
      .frame::before {
        rotate: calc(var(--sheet-tilt, -1.6deg) * 1.8);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .frame::before {
        transition: none;
      }
    }
  }
</style>
