<script lang="ts">
  import Image from "#lib/components/media/Image.svelte";
  import type { ComponentProps } from "svelte";
  import { cx } from "#lib/utils/classNames.js";
  import { useLightbox } from "#lib/actions/action.lightbox.js";
  import { isUpright, toFolio } from "#lib/components/photos/plates.js";
  import { getCameraLabel, getExifSettings, parseExif } from "#lib/components/photos/exif.js";

  /**
   * A photo series as a dense, slightly unruly grid: two or three photos per
   * row, uprights narrower than landscapes, rows offset and every photo on a
   * tilted black sheet. Each photo is a button that opens the lightbox, where
   * the full-size viewing happens. The caption under each photo carries its
   * number, its camera settings and, if set, its title.
   */
  type LightboxPhotosProps = {
    compName?: string;
    className?: string;
    images: ComponentProps<typeof Image>["image"][];
    galleryId?: string;
  };

  let { compName = "LightboxPhotos", className, images }: LightboxPhotosProps = $props();

  const items = $derived(
    images.map((image) => ({
      src: image?.url,
      thumb: image?.url,
      width: image?.width?.toString()
    }))
  );

  const SIZES = {
    upright: "(min-width: 1700px) 480px, (min-width: 48rem) 30vw, 46vw",
    wide: "(min-width: 1700px) 720px, (min-width: 48rem) 46vw, 94vw"
  } as const;

  type GalleryImage = LightboxPhotosProps["images"][number];

  const getExif = (image: GalleryImage) => (image?.__typename === "images_Asset" ? parseExif(image.exif) : undefined);

  const exifs = $derived(images.map(getExif));

  /** Name the camera per photo only when the series mixes bodies. */
  const mixedCameras = $derived(new Set(exifs.map((exif) => exif?.cameraModel).filter(Boolean)).size > 1);

  const getSettings = (index: number) => {
    const exif = exifs[index];
    const camera = mixedCameras ? getCameraLabel(exif) : undefined;
    return [camera, ...getExifSettings(exif)].filter(Boolean).join(" · ");
  };

  const getCaption = (image: LightboxPhotosProps["images"][number]) => {
    if (image?.__typename !== "images_Asset") return undefined;
    return image.customTitle?.trim() || image.caption?.trim() || undefined;
  };
</script>

{#if images.length > 0}
  <div
    data-comp={compName}
    class={cx("lightbox-photos", className)}
    use:useLightbox={{ items, showThumbs: false, className: "is-photos" }}
  >
    {#each images as image, index (index)}
      {@const shape = isUpright(image) ? "upright" : "wide"}
      {@const caption = getCaption(image)}
      {@const settings = getSettings(index)}
      <figure class="plate" data-shape={shape}>
        <button type="button" class="plate-open ink-sheet" data-index={index}>
          <Image
            className="plate-image"
            {image}
            {index}
            lazy={index > 2}
            preload={index === 0}
            fetchPriority={index === 0 ? "high" : "auto"}
            sizes={SIZES[shape]}
          />
          <span class="sr-only">Enlarge photo {index + 1}</span>
        </button>
        <figcaption class="caption">
          <span class="plate-no" aria-hidden="true">{toFolio(index + 1)}</span>
          <span class="caption-body">
            <span class="sr-only">Photo {index + 1}{caption || settings ? ":" : ""}</span>
            {#if caption}<span class="caption-text">{caption}</span>{/if}
            {#if settings}<span class="settings">{settings}</span>{/if}
          </span>
        </figcaption>
      </figure>
    {/each}
  </div>
{/if}

<style>
  @layer components {
    .lightbox-photos {
      display: grid;
      grid-template-columns: repeat(12, minmax(0, 1fr));
      grid-auto-flow: row dense;
      gap: clamp(2.5rem, 5vw, 4.5rem) clamp(1.25rem, 3vw, 2.75rem);
      align-items: start;
      /* Only the photos open the lightbox; clicks on captions and gaps fall through. */
      pointer-events: none;
    }

    .plate {
      grid-column: span 6;
      display: grid;
      gap: 0.75rem;
      margin: 0;
      min-inline-size: 0;

      &[data-shape="wide"] {
        grid-column: span 12;
      }

      @media (width >= 48rem) {
        grid-column: span 4;

        &[data-shape="wide"] {
          grid-column: span 6;
        }
      }

      /* Unruly rhythm: offsets and sheet angles cycle through five variants. */
      &:nth-child(5n + 2) {
        --sheet-x: -0.75rem;
        --sheet-tilt: 1.4deg;

        margin-block-start: clamp(1.5rem, 4vw, 3.5rem);
      }

      &:nth-child(5n + 3) {
        --sheet-tilt: -0.8deg;

        margin-block-start: clamp(0.5rem, 1.5vw, 1.25rem);
        padding-inline: clamp(0rem, 1.5vw, 1.5rem);
      }

      &:nth-child(5n + 4) {
        --sheet-x: -0.6rem;
        --sheet-y: 0.9rem;
        --sheet-tilt: 2deg;

        margin-block-start: clamp(2rem, 6vw, 5rem);
      }

      &:nth-child(5n) {
        --sheet-tilt: -2.2deg;

        padding-inline-start: clamp(0rem, 2vw, 2rem);
      }
    }

    .plate-open {
      display: block;
      inline-size: 100%;
      padding: 0;
      border: 0;
      background: none;
      cursor: zoom-in;
      pointer-events: auto;
      outline-offset: 0.375rem;
    }

    .plate-open::before {
      transition: rotate 300ms var(--ease-out);
    }

    .plate-open:is(:hover, :focus-visible)::before {
      rotate: calc(var(--sheet-tilt, -1.6deg) * 1.8);
    }

    .plate-open :global(.plate-image) {
      display: block;
      inline-size: 100%;
      block-size: auto;
    }

    /* Number in the gutter, then the title (if any) and the settings line. */
    .caption {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      align-items: baseline;
      gap: 0.75em;
      margin-block-start: 0.6rem;
      padding-inline-start: clamp(0.25rem, 1vw, 0.75rem);
      font-size: var(--text-sm);
      line-height: var(--leading-snug);
    }

    .caption-body {
      display: grid;
      gap: 0.15rem;
      min-inline-size: 0;
    }

    .settings {
      font-size: var(--text-xs);
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      color: var(--color-ink-soft);
    }

    .plate-no {
      font-size: var(--text-xs);
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      color: var(--color-graphite);
    }

    .caption-text {
      font-weight: 600;
      max-inline-size: var(--measure-narrow);
    }

    @media (prefers-reduced-motion: reduce) {
      .plate-open::before {
        transition: none;
      }
    }
  }
</style>
