<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { ComponentProps } from "svelte";
  import Image from "#lib/components/media/Image.svelte";
  import Time from "#lib/components/text/Time.svelte";
  import NumberDot from "#lib/components/diary/NumberDot.svelte";
  import HandNote from "#lib/components/diary/HandNote.svelte";
  import { splitPhotoTitle } from "#lib/components/photos/photoTitle.js";
  import type { PlateAspect } from "#lib/components/photos/plates.js";

  /**
   * A photo collection as a book plate: the picture on white paper with a
   * printed caption underneath (❶ Title ——— frames, date · camera) and an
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
    /** Plate number shown as ❶. */
    n?: number | string;
    /** Number of photos in the collection, set like a folio. */
    count?: number;
    date?: unknown;
    gear?: string;
    /** Handwritten aside. Defaults to the parenthetical part of `headline`. */
    note?: string;
    aspect?: PlateAspect;
    /** `bleed`: the image spans the viewport and the caption aligns to the content column. */
    layout?: "plate" | "bleed";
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
    n,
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
  const aside = $derived(note ?? parts.note);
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
      <div class="frame">
        <Image {image} {fetchPriority} {lazy} {preload} {sizes} decorative className="plate-image" />
      </div>
    {/if}

    <div class="caption">
      <div class="title-row">
        {#if n !== undefined}
          <NumberDot {n} decorative className="plate-number" />
        {/if}
        <svelte:element this={headingTag} class="title">{parts.title}</svelte:element>
        {#if count}
          <span class="leader" aria-hidden="true"></span>
          <span class="count">{count} <span class="sr-only">photos</span></span>
        {/if}
      </div>

      {#if date || gear}
        <div class="meta">
          {#if date}
            <Time timestamp={date} icon={false} className="plate-date" />
          {/if}
          {#if gear}<span class="gear">{gear}</span>{/if}
        </div>
      {/if}

      {#if aside}
        <HandNote tag="span" size="sm" className="plate-note">{aside}</HandNote>
      {/if}
    </div>
  </a>
{/if}

<style>
  @layer components {
    .card-photos {
      --plate-keyline: var(--rule-hair);
      --plate-keyline-offset: clamp(0.3rem, 0.6vw, 0.5rem);

      display: flex;
      flex-direction: column;
      gap: calc(var(--plate-keyline-offset) + clamp(0.75rem, 1.4vw, 1.1rem));
      color: var(--color-ink);
      text-decoration: none;
    }

    .frame {
      /* Passe-partout keyline, like a mounted print on the page. */
      outline: var(--plate-keyline) solid var(--color-ink);
      outline-offset: var(--plate-keyline-offset);
      transition:
        outline-width var(--default-transition-duration) var(--default-transition-timing-function),
        outline-offset var(--default-transition-duration) var(--default-transition-timing-function);
    }

    .card-photos :global(.plate-image) {
      display: block;
      inline-size: 100%;
      block-size: auto;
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

    .caption {
      display: grid;
      gap: 0.4rem;
      min-inline-size: 0;
    }

    .title-row {
      display: flex;
      align-items: baseline;
      gap: 0.6em;
      min-inline-size: 0;
    }

    .card-photos :global(.plate-number) {
      align-self: center;
    }

    .title {
      margin: 0;
      min-inline-size: 0;
      font-family: var(--font-body);
      font-size: var(--text-lg);
      font-weight: 800;
      line-height: 1.15;
      letter-spacing: -0.01em;
      overflow-wrap: anywhere;
    }

    .leader {
      flex: 1 1 1.5rem;
      min-inline-size: 1.5rem;
      border-block-end: var(--leader);
      translate: 0 -0.3em;
    }

    .count {
      font-size: var(--text-sm);
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }

    .meta {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      column-gap: 0.5em;
      font-size: var(--text-xs);
      font-weight: 600;
      line-height: var(--leading-snug);
      color: var(--color-ink-soft);
    }

    .meta > :global(* + *)::before {
      content: "·" / "";
      margin-inline-end: 0.5em;
    }

    .card-photos :global(.plate-note) {
      justify-self: start;
      margin-block-start: 0.15rem;
    }

    /* Full-bleed plate: image edge to edge, caption back on the content column. */
    [data-layout="bleed"] {
      .frame {
        outline: 0;
      }

      .caption {
        padding-inline: calc(
          (
              100% -
                min(100% - var(--padding-left) - var(--padding-right) - 2 * var(--col-gap), var(--content-max-width))
            ) /
            2
        );

        @media (width >= 48rem) {
          grid-template-columns: minmax(0, 1fr) auto;
          align-items: baseline;
          column-gap: var(--col-gap);
        }
      }

      .title {
        font-size: var(--text-2xl);
      }

      :global(.plate-note) {
        @media (width >= 48rem) {
          grid-column: 2;
          grid-row: 1 / span 2;
          align-self: center;
        }
      }
    }

    .card-photos:hover,
    .card-photos:focus-visible {
      --plate-keyline: var(--rule-thin);
      --plate-keyline-offset: clamp(0.15rem, 0.3vw, 0.25rem);

      .leader {
        border-block-end: 3px solid currentColor;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .frame {
        transition: none;
      }
    }
  }
</style>
