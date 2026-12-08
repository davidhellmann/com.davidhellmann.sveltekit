<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { WorkEntry } from "#lib/types/content.js";
  import { useWaypoint } from "#lib/actions/action.waypoint.js";
  import Image from "#lib/components/media/Image.svelte";
  import NumberDot from "#lib/components/diary/NumberDot.svelte";
  import WorkSketchbook from "#lib/components/illustrations/WorkSketchbook.svelte";
  import { formatPlateNumber, getWorkYear } from "#lib/components/work/work-recipe.js";

  /**
   * Work index as numbered book plates in an asymmetric print grid.
   * Each plate: grayscale image (colour on hover/focus), ❶ ——— year, heavy title, meta.
   */
  type WorkPlatesProps = {
    compName?: string;
    className?: string;
    entries: WorkEntry[];
    headingTag?: "h2" | "h3";
    prioritizeFirst?: boolean;
  };

  const {
    compName = "WorkPlates",
    className,
    entries,
    headingTag = "h3",
    prioritizeFirst = false
  }: WorkPlatesProps = $props();

  /** Six-plate rhythm on wide screens: big/small pairs that alternate sides. */
  const SLOT_COUNT = 6;
  const slotSizes = [
    "(min-width: 64rem) 56vw, (min-width: 48rem) 48vw, 92vw",
    "(min-width: 64rem) 32vw, (min-width: 48rem) 48vw, 80vw",
    "(min-width: 64rem) 40vw, (min-width: 48rem) 48vw, 92vw",
    "(min-width: 64rem) 40vw, (min-width: 48rem) 48vw, 80vw",
    "(min-width: 64rem) 32vw, (min-width: 48rem) 48vw, 92vw",
    "(min-width: 64rem) 56vw, (min-width: 48rem) 48vw, 80vw"
  ];

  const plates = $derived(entries.filter((entry) => entry?.title && entry?.url));
</script>

{#if plates.length > 0}
  <ol class={cx("work-plates", className)} data-comp={compName} use:useWaypoint={{ staggeringDelay: 80 }} data-waypoint>
    {#each plates as entry, i (entry.id)}
      {@const image = entry.image?.[0]}
      {@const number = i + 1}
      {@const year = getWorkYear(entry.postDate)}
      {@const client = entry.client?.[0]?.title}
      {@const category = entry.workType?.[0]?.title}
      {@const isLcp = prioritizeFirst && i === 0}
      <li
        class={cx("plate", !isLcp && "is-fadeInUp")}
        id={`plate-${formatPlateNumber(number)}`}
        data-slot={i % SLOT_COUNT}
        data-waypoint-target={isLcp ? undefined : ""}
      >
        <div class="plate-media">
          {#if image}
            <Image
              className="plate-image"
              {image}
              decorative={true}
              focalPoint={[0.5, 0]}
              lazy={!isLcp}
              preload={isLcp}
              fetchPriority={isLcp ? "high" : "auto"}
              sizes={slotSizes[i % SLOT_COUNT]}
            />
          {:else}
            <div class="plate-empty"><WorkSketchbook className="ink-art" /></div>
          {/if}
        </div>

        <div class="plate-caption">
          <div class="plate-folio">
            <NumberDot n={number} decorative={true} />
            <span class="plate-rule" aria-hidden="true"></span>
            {#if year}<time class="plate-year" datetime={year}>{year}</time>{/if}
          </div>
          <svelte:element this={headingTag} class="plate-title">
            <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
            <a class="plate-link" href={entry.url}>
              <span class="sr-only">Plate {number}:</span>
              {entry.title}
            </a>
          </svelte:element>
          {#if client || category}
            <p class="plate-meta">
              {#if client}<span>{client}</span>{/if}
              {#if client && category}<span aria-hidden="true"> · </span>{/if}
              {#if category}<span>{category}</span>{/if}
            </p>
          {/if}
          {#if entry.descriptionPlain}
            <p class="plate-description">{entry.descriptionPlain}</p>
          {/if}
        </div>
      </li>
    {/each}
  </ol>
{/if}

<style>
  @layer components {
    .work-plates {
      --plate-gap-y: clamp(3.5rem, 7vw, 7.5rem);

      display: grid;
      grid-template-columns: repeat(12, minmax(0, 1fr));
      column-gap: var(--col-gap);
      row-gap: var(--plate-gap-y);
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .plate {
      --plate-ratio: 4 / 3;
      --plate-offset: 0;

      position: relative;
      grid-column: 1 / -1;
      display: grid;
      align-content: start;
      gap: 1.1rem;
      margin-block-start: var(--plate-offset);

      /* Mobile: a gentle zig-zag so the column reads like a printed page. */
      &:nth-child(even) {
        margin-inline-start: 12%;
      }

      &:nth-child(odd) {
        margin-inline-end: 6%;
      }

      @media (width >= 48rem) {
        margin-inline: 0;

        &:nth-child(odd) {
          grid-column: 1 / span 6;
          margin-inline: 0;
        }

        &:nth-child(even) {
          grid-column: 8 / span 5;
          margin-inline: 0;
          --plate-offset: clamp(3rem, 9vw, 8rem);
          --plate-ratio: 4 / 5;
        }
      }

      @media (width >= 64rem) {
        &[data-slot="0"] {
          grid-column: 1 / span 7;
          --plate-ratio: 4 / 3;
          --plate-offset: 0;
        }

        &[data-slot="1"] {
          grid-column: 9 / span 4;
          --plate-ratio: 4 / 5;
          --plate-offset: clamp(6rem, 12vw, 13rem);
        }

        &[data-slot="2"] {
          grid-column: 2 / span 5;
          --plate-ratio: 1 / 1;
          --plate-offset: 0;
        }

        &[data-slot="3"] {
          grid-column: 8 / span 5;
          --plate-ratio: 3 / 2;
          --plate-offset: clamp(4rem, 8vw, 9rem);
        }

        &[data-slot="4"] {
          grid-column: 1 / span 4;
          --plate-ratio: 4 / 5;
          --plate-offset: clamp(2rem, 4vw, 4rem);
        }

        &[data-slot="5"] {
          grid-column: 6 / span 7;
          --plate-ratio: 16 / 10;
          --plate-offset: 0;
        }
      }
    }

    .plate-media {
      aspect-ratio: var(--plate-ratio);
      overflow: clip;
      background-color: var(--color-paper-warm);
      border: var(--rule-hair) solid var(--color-pencil);
    }

    .plate-media :global(.plate-image) {
      display: block;
      inline-size: 100%;
      block-size: 100%;
      filter: grayscale(1) contrast(1.05);
      transition:
        filter 450ms var(--ease-out),
        scale 700ms var(--ease-out);
    }

    .plate-empty {
      display: grid;
      place-items: center;
      block-size: 100%;
      padding: 12%;
    }

    .plate:hover .plate-media :global(.plate-image),
    .plate:has(.plate-link:focus-visible) .plate-media :global(.plate-image) {
      filter: none;
      scale: 1.02;
    }

    .plate-caption {
      display: grid;
      gap: 0.4rem;
      max-inline-size: 40rem;
    }

    .plate-folio {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-block-end: 0.35rem;
    }

    .plate-rule {
      flex: 1;
      border-block-end: var(--rule-hair) solid var(--color-ink);
    }

    .plate-year {
      font-size: var(--text-sm);
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }

    .plate-title {
      margin: 0;
      font-family: var(--font-body);
      font-size: var(--text-2xl);
      font-weight: 800;
      line-height: 1.05;
      letter-spacing: -0.02em;
      overflow-wrap: anywhere;
    }

    .plate-link {
      color: inherit;
      text-decoration: none;

      /* Whole plate is the hit area; the title stays the accessible link name. */
      &::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 1;
      }
    }

    .plate:hover .plate-link,
    .plate-link:focus-visible {
      text-decoration: underline;
      text-decoration-thickness: 2px;
      text-underline-offset: 0.14em;
    }

    .plate-meta {
      font-size: var(--text-xs);
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--color-ink-soft);
    }

    .plate-description {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 3;
      line-clamp: 3;
      overflow: hidden;
      max-inline-size: var(--measure-narrow);
      margin-block-start: 0.35rem;
      font-size: var(--text-sm);
      line-height: var(--leading-relaxed);
      color: var(--color-ink-soft);
    }

    @media (prefers-reduced-motion: reduce) {
      .plate-media :global(.plate-image) {
        transition: none;
      }

      .plate:hover .plate-media :global(.plate-image),
      .plate:has(.plate-link:focus-visible) .plate-media :global(.plate-image) {
        scale: none;
      }
    }
  }
</style>
