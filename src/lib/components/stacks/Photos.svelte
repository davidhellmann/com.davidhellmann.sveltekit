<script lang="ts">
  import type { PhotosEntry } from "#lib/types/content.js";
  import { cx } from "#lib/utils/classNames.js";
  import Pagination from "#lib/components/navigation/Pagination.svelte";
  import CardPhotos from "#lib/components/cards/Photos.svelte";
  import { getExifData } from "#lib/utils/getExifData.js";
  import { useWaypoint } from "#lib/actions/action.waypoint.js";

  /**
   * Photo collections in three columns (two on tablets, one on phones). Every photo
   * keeps its own format, and the plates in a row start at different heights, so
   * three landscapes side by side never line up like a contact sheet.
   */
  type StackPhotosProps = {
    compName?: string;
    className?: string;
    entries: PhotosEntry[];
    showPagination?: boolean;
    totalItems?: number;
    totalPages?: number;
    page?: number;
    headingTag?: "h2" | "h3";
  };

  let {
    compName = "StackPhotos",
    className,
    entries,
    showPagination = true,
    totalItems,
    totalPages,
    page,
    headingTag = "h2"
  }: StackPhotosProps = $props();

  const plates = $derived(
    entries.filter(
      (entry): entry is PhotosEntry & { title: string; url: string } =>
        entry?.__typename === "page_photosSingle_Entry" && Boolean(entry.title && entry.url)
    )
  );

  const SIZES = "(min-width: 1700px) 520px, (min-width: 64rem) 31vw, (min-width: 48rem) 46vw, 92vw";
</script>

{#if plates.length > 0}
  <div class={cx("stack-photos fluid-grid", className)} data-comp={compName}>
    {#key page}
      <ul class="plates">
        {#each plates as entry, i (entry.id)}
          {@const archiveImages = entry?.archiveImages ?? []}
          {@const previewImages = (entry?.previewImages ?? []).filter((img): img is NonNullable<typeof img> =>
            Boolean(img)
          )}
          {@const exifDataParsed = getExifData(archiveImages)}
          {@const isFirst = i === 0}
          <!-- Each plate is its own waypoint, so it is drawn in when it scrolls into view. -->
          <li class="plate" use:useWaypoint data-waypoint>
            <CardPhotos
              headline={entry.title}
              url={entry.url}
              image={previewImages[0]}
              count={archiveImages.length}
              date={entry?.postDate}
              gear={exifDataParsed.cameras?.slice(0, 2).join(" · ")}
              aspect="natural"
              sizes={SIZES}
              lazy={!isFirst}
              preload={isFirst}
              fetchPriority={isFirst ? "high" : "auto"}
              waypoint={!isFirst}
              {headingTag}
              className={isFirst ? undefined : "is-inkDraw"}
            />
          </li>
        {/each}
      </ul>
    {/key}

    {#if showPagination && totalItems && totalPages && totalPages > 1 && page}
      <Pagination {totalItems} {totalPages} currentPage={page} uri="/photos" className="stack-pagination" />
    {/if}
  </div>
{/if}

<style>
  @layer components {
    .stack-photos {
      row-gap: clamp(3rem, 8vw, 7rem);
    }

    .plates {
      --offset-step: clamp(2rem, 4vw, 4.5rem);

      grid-column: content;
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      align-items: start;
      gap: clamp(3.5rem, 7vw, 6rem) clamp(1.5rem, 3vw, 3rem);
      margin: 0;
      padding: 0;
      list-style: none;

      @media (width >= 48rem) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      @media (width >= 64rem) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }

    .plate {
      --offset: 0;

      min-inline-size: 0;
      margin-block-start: calc(var(--offset) * var(--offset-step));

      /* Alternate the angle of the black sheet behind each photo. */
      &:nth-child(3n + 2) {
        --sheet-x: -0.85rem;
        --sheet-tilt: 1.3deg;
      }

      &:nth-child(3n) {
        --sheet-x: 0.7rem;
        --sheet-y: 0.7rem;
        --sheet-tilt: -0.9deg;
      }
    }

    /* Two columns: the right one starts lower. */
    @media (width >= 48rem) and (width < 64rem) {
      .plate:nth-child(2n) {
        --offset: 1.5;
        --ink-i: 1;
      }
    }

    /* Three columns: a different start height for every place in a row, and the
       pattern turns over every second row so it never reads as a repeat. */
    @media (width >= 64rem) {
      .plate:nth-child(6n + 2) {
        --offset: 2;
      }

      .plate:nth-child(6n + 3) {
        --offset: 0.75;
      }

      .plate:nth-child(6n + 4) {
        --offset: 1.25;
      }

      .plate:nth-child(6n + 6) {
        --offset: 2.25;
      }

      .plate:nth-child(3n + 2) {
        --ink-i: 1;
      }

      .plate:nth-child(3n) {
        --ink-i: 2;
      }
    }
  }

  @layer utilities {
    .stack-photos :global(.stack-pagination) {
      grid-column: content;
    }
  }
</style>
