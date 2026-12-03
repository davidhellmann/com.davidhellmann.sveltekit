<script lang="ts">
  import type { PhotosEntry } from "#lib/types/content.js";
  import { cx } from "#lib/utils/classNames.js";
  import Pagination from "#lib/components/navigation/Pagination.svelte";
  import Image from "#lib/components/media/Image.svelte";
  import Headline from "#lib/components/text/Headline.svelte";
  import Time from "#lib/components/text/Time.svelte";
  import { getExifData } from "#lib/utils/getExifData.js";
  import { useWaypoint } from "#lib/actions/action.waypoint.js";

  type StackPhotosProps = {
    compName?: string;
    className?: string;
    entries: PhotosEntry[];
    showPagination?: boolean;
    totalItems?: number;
    totalPages?: number;
    page?: number;
  };

  let {
    compName = "StackPhotos",
    className,
    entries,
    showPagination = true,
    totalItems,
    totalPages,
    page
  }: StackPhotosProps = $props();

  const transformTitle = (title?: string) => {
    return title?.split(" (")?.[0] ?? title;
  };
</script>

{#if entries}
  <div class={cx("stack-photos", className)} data-comp={compName}>
    {#key page}
      <ul class="stack-list" use:useWaypoint data-waypoint>
        {#each entries as entry, i (entry.id)}
          {#if entry?.__typename === "page_photosSingle_Entry"}
            {@const archiveImages = entry?.archiveImages ?? []}
            {@const previewImages = (entry?.previewImages ?? []).filter((img): img is NonNullable<typeof img> =>
              Boolean(img)
            )}
            {#if entry?.title && entry?.url}
              {@const exifDataParsed = getExifData(archiveImages)}
              <li class={cx("stack-item", i > 0 && "is-zoomInUp")} data-waypoint-target={i > 0 ? "" : undefined}>
                <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
                <a class="stack-link" href={entry?.url}>
                  <div class="stack-text">
                    <div class="stack-meta-row">
                      <span class="stack-count">{archiveImages.length}</span>

                      {#if entry?.postDate}
                        <Time className="stack-time" timestamp={entry?.postDate} />
                      {/if}
                    </div>
                    <Headline className="stack-headline" text={transformTitle(entry?.title)} />

                    {#if exifDataParsed.cameras || exifDataParsed.lenses || entry?.postDate}
                      <div class="gear-wrapper">
                        {#if exifDataParsed.cameras}
                          <ul class="gear-list">
                            {#each exifDataParsed.cameras as camera (camera)}
                              <li>{camera}</li>
                            {/each}
                          </ul>
                        {/if}
                      </div>
                    {/if}
                  </div>

                  <div class="stack-images">
                    {#each previewImages as image (image.id)}
                      {@const isFirstPreview = i === 0 && image.id === previewImages[0]?.id}
                      <div class="preview-frame">
                        <Image
                          className="preview-image aspect-instagram"
                          {image}
                          lazy={i > 0}
                          preload={isFirstPreview}
                          fetchPriority={i === 0 ? "high" : "auto"}
                          sizes="(min-width: 1280px) 150px, (min-width: 1024px) 120px, 25vw"
                        />
                      </div>
                    {/each}
                  </div>
                </a>
              </li>
            {/if}
          {/if}
        {/each}
      </ul>
    {/key}

    {#if showPagination && totalItems && totalPages && totalPages > 1 && page}
      <Pagination {totalItems} {totalPages} currentPage={page} theme="photos" uri="/photos" />
    {/if}
  </div>
{/if}

<style>
  @layer components {
    .stack-list {
      display: grid;
      grid-template-columns: repeat(1, minmax(0, 1fr));
      border-block: 1px solid var(--color-neutral-200);
    }

    ul > li:nth-child(n + 5) {
      content-visibility: auto;
      contain-intrinsic-block-size: auto 14rem;
    }

    .stack-item + .stack-item {
      border-block-start: 1px solid var(--color-neutral-200);
    }

    .stack-link {
      display: flex;
      flex-direction: column;
      block-size: 100%;
      gap: calc(var(--spacing) * 6);
      padding-block: calc(var(--spacing) * 6);
      background-color: var(--color-white);
      transition: background-color var(--default-transition-duration) var(--default-transition-timing-function);

      &:hover {
        background-color: var(--color-neutral-50);
      }

      @media (width >= 64rem) {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: calc(var(--spacing) * 10);
        padding-inline: calc(var(--spacing) * 6);
      }
    }

    .stack-text {
      inline-size: 100%;

      @media (width >= 64rem) {
        inline-size: 50%;
      }
    }

    .stack-meta-row {
      display: flex;
      gap: calc(var(--spacing) * 4);
      align-items: center;
    }

    .stack-count {
      transition: background-color var(--default-transition-duration) var(--default-transition-timing-function);
      margin-block-end: calc(var(--spacing) * 2);
      font-family: var(--font-mono);
      font-size: var(--text-xs);
      font-weight: var(--font-weight-bold);
      color: var(--color-white);
      background-color: var(--color-black);
      line-height: 1;
      inline-size: calc(var(--spacing) * 10);
      block-size: calc(var(--spacing) * 10);
      border-radius: var(--radius-full);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .stack-link:hover .stack-count {
      background-color: red;
    }

    .gear-wrapper {
      display: flex;
      flex-direction: column;
      gap: calc(var(--spacing) * 2);
    }

    .gear-list {
      font-family: var(--font-mono);
      font-size: var(--text-xs);
      line-height: var(--text-xs--line-height);
      font-weight: var(--font-weight-medium);
      color: var(--color-neutral-400);
    }

    .stack-images {
      display: flex;
      gap: calc(var(--spacing) * 2);
      inline-size: 100%;
      block-size: 100%;

      @media (width >= 64rem) {
        inline-size: 50%;
      }
    }

    .preview-frame {
      border-radius: var(--radius-md);
      min-inline-size: 0;
      flex: 1 1 0%;
      overflow: hidden;
      display: flex;
      block-size: 100%;
    }
  }

  @layer utilities {
    .stack-photos :global(.stack-time) {
      font-size: var(--text-xs);
      line-height: var(--text-xs--line-height);
      margin-block-start: calc(var(--spacing) * -2);
    }

    .stack-photos :global(.stack-headline) {
      font-family: var(--font-mono);
      font-size: var(--text-base);
      font-weight: var(--font-weight-medium);
      line-height: var(--leading-tight);
    }

    .stack-photos :global(.preview-image) {
      inline-size: 100%;
      block-size: 100%;
      transition: transform var(--default-transition-duration) var(--default-transition-timing-function);
    }

    .stack-photos :global(.preview-image:hover) {
      scale: 1.05;
    }
  }
</style>
