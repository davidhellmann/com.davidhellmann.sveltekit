<script lang="ts">
  import type { PhotosEntry } from "#lib/types/content.js";
  import { cx } from "#lib/utils/classNames.js";
  import Pagination from "#lib/components/navigation/Pagination.svelte";
  import CardPhotos from "#lib/components/cards/Photos.svelte";
  import { getExifData } from "#lib/utils/getExifData.js";
  import { getArchivePlate } from "#lib/components/photos/plates.js";
  import { useWaypoint } from "#lib/actions/action.waypoint.js";

  /**
   * Photo collections as photo-book plates on the 12 content columns, in an
   * asymmetric rhythm (see `getArchivePlate`). Nothing bleeds edge to edge.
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
</script>

{#if plates.length > 0}
  <div class={cx("stack-photos fluid-grid", className)} data-comp={compName}>
    {#key page}
      <ul class="plates fluid-grid" use:useWaypoint data-waypoint>
        {#each plates as entry, i (entry.id)}
          {@const archiveImages = entry?.archiveImages ?? []}
          {@const previewImages = (entry?.previewImages ?? []).filter((img): img is NonNullable<typeof img> =>
            Boolean(img)
          )}
          {@const exifDataParsed = getExifData(archiveImages)}
          {@const plate = getArchivePlate(i)}
          {@const isFirst = i === 0}
          <li class="plate" data-role={plate.role}>
            <CardPhotos
              headline={entry.title}
              url={entry.url}
              image={previewImages[0]}
              count={archiveImages.length}
              date={entry?.postDate}
              gear={exifDataParsed.cameras?.slice(0, 2).join(" · ")}
              aspect={plate.aspect}
              layout={plate.role === "feature" ? "feature" : "plate"}
              sizes={plate.sizes}
              lazy={!isFirst}
              preload={isFirst}
              fetchPriority={isFirst ? "high" : "auto"}
              waypoint={!isFirst}
              {headingTag}
              className={isFirst ? undefined : "is-fadeInUp"}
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
      grid-column: full;
      row-gap: clamp(3.5rem, 9vw, 9rem);
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .plate {
      grid-column: content;
      min-inline-size: 0;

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

      &:nth-child(n + 5) {
        content-visibility: auto;
        contain-intrinsic-block-size: auto 36rem;
        /* content-visibility clips paint at the box: leave room for the black
           sheet, which sits offset and tilted behind the image. */
        padding: 1.5rem;
        margin: -1.5rem;
      }
    }

    /* Mobile: one plate per row, indented left/right for rhythm. */
    [data-role="feature"] {
      grid-column: content;
    }

    [data-role="half-start"] {
      grid-column: col-1 / span 10;
    }

    [data-role="half-end"] {
      grid-column: col-3 / span 10;
    }

    [data-role="small"] {
      grid-column: col-5 / span 8;
    }

    [data-role="inset"] {
      grid-column: col-2 / span 10;
    }

    @media (width >= 64rem) {
      [data-role="feature"] {
        grid-column: col-2 / span 10;
      }
    }

    @media (width >= 48rem) {
      [data-role="half-start"] {
        grid-column: col-1 / span 6;
      }

      /* Second half-page drops lower, like a facing page set on a different line. */
      [data-role="half-end"] {
        grid-column: col-8 / span 5;
        margin-block-start: clamp(4rem, 12vw, 12rem);
      }

      [data-role="wide"] {
        grid-column: col-1 / span 8;
      }

      [data-role="small"] {
        grid-column: col-10 / span 3;
        align-self: end;
      }

      [data-role="inset"] {
        grid-column: col-4 / span 6;
      }
    }
  }

  @layer utilities {
    .stack-photos :global(.stack-pagination) {
      grid-column: content;
    }
  }
</style>
