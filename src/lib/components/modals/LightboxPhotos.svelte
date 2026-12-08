<script lang="ts">
  import Image from "#lib/components/media/Image.svelte";
  import type { ComponentProps } from "svelte";
  import { cx } from "#lib/utils/classNames.js";
  import { useLightbox } from "#lib/actions/action.lightbox.js";
  import { getGallerySizes, layoutGallery, toFolio } from "#lib/components/photos/plates.js";

  /**
   * A photo series laid out as book plates; captions carry a quiet plate number.
   * Images keep their proportions; each plate is a button that opens the
   * lazily loaded lightbox at that image.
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

  const spreads = $derived(layoutGallery(images));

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
    {#each spreads as spread (spread.items.join("-"))}
      <div class="spread" data-kind={spread.kind} data-align={spread.align}>
        {#each spread.items as index, position (index)}
          {@const image = images[index]}
          {@const caption = getCaption(image)}
          {@const plateNumber = toFolio(index + 1)}
          <figure class="plate" data-position={position}>
            <button type="button" class="plate-open" data-index={index}>
              <Image
                className="plate-image"
                {image}
                {index}
                lazy={index > 0}
                preload={index === 0}
                fetchPriority={index === 0 ? "high" : "auto"}
                sizes={getGallerySizes(spread, position)}
              />
              <span class="sr-only">Enlarge plate {index + 1}</span>
            </button>
            <figcaption class="caption">
              <span class="plate-no" aria-hidden="true">{plateNumber}</span>
              <span class="sr-only">Photo {index + 1}{caption ? ":" : ""}</span>
              {#if caption}<span class="caption-text">{caption}</span>{/if}
            </figcaption>
          </figure>
        {/each}
      </div>
    {/each}
  </div>
{/if}

<style>
  @layer components {
    .lightbox-photos {
      display: grid;
      row-gap: clamp(3.5rem, 9vw, 8rem);
      /* Only the plates open the lightbox; clicks on captions and gaps fall through. */
      pointer-events: none;
    }

    .spread {
      display: grid;
      grid-template-columns: repeat(12, minmax(0, 1fr));
      column-gap: var(--col-gap);
      row-gap: clamp(2.5rem, 7vw, 4rem);
      align-items: start;
    }

    .plate {
      margin: 0;
      grid-column: 1 / -1;
      display: grid;
      gap: 0.75rem;
      min-inline-size: 0;
    }

    /* Mobile: one plate per row, uprights indented left/right. */
    [data-kind="single"][data-align="start"] .plate,
    [data-kind="pair"] .plate[data-position="0"] {
      grid-column: 1 / span 10;
    }

    [data-kind="single"][data-align="end"] .plate,
    [data-kind="pair"] .plate[data-position="1"] {
      grid-column: 3 / span 10;
    }

    @media (width >= 48rem) {
      [data-kind="wide"][data-align="start"] .plate {
        grid-column: 1 / span 9;
      }

      [data-kind="wide"][data-align="end"] .plate {
        grid-column: 4 / span 9;
      }

      [data-kind="single"][data-align="start"] .plate {
        grid-column: 2 / span 5;
      }

      [data-kind="single"][data-align="end"] .plate {
        grid-column: 7 / span 5;
      }

      /* Pair: one larger plate, one smaller and set lower — an asymmetric facing spread. */
      [data-kind="pair"][data-align="start"] {
        .plate[data-position="0"] {
          grid-column: 1 / span 6;
        }

        .plate[data-position="1"] {
          grid-column: 8 / span 5;
          margin-block-start: clamp(3rem, 10vw, 10rem);
        }
      }

      [data-kind="pair"][data-align="end"] {
        .plate[data-position="0"] {
          grid-column: 1 / span 5;
          margin-block-start: clamp(3rem, 10vw, 10rem);
        }

        .plate[data-position="1"] {
          grid-column: 7 / span 6;
        }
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

    .plate-open :global(.plate-image) {
      display: block;
      inline-size: 100%;
      block-size: auto;
    }

    .caption {
      display: flex;
      align-items: baseline;
      gap: 0.55em;
      font-size: var(--text-sm);
      line-height: var(--leading-snug);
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

    /* Hover: a hairline keyline appears like a print being lifted from the page. */
    .plate-open:hover {
      outline: var(--rule-hair) solid var(--color-ink);
    }
  }
</style>
