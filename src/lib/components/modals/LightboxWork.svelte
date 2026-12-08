<script lang="ts">
  import Image from "#lib/components/media/Image.svelte";
  import type { ComponentProps } from "svelte";
  import { cx } from "#lib/utils/classNames.js";
  import NumberDot from "#lib/components/diary/NumberDot.svelte";
  import { useLightbox } from "#lib/actions/action.lightbox.js";
  import { formatPlateNumber, toPlainText } from "#lib/components/work/work-recipe.js";

  type LightboxImage = ComponentProps<typeof Image>["image"];

  /**
   * A group of project images as numbered book plates. Clicking (or pressing
   * Enter/Space on) a plate opens LightGallery, which `useLightbox` lazy-loads.
   */
  type LightboxWorkProps = {
    compName?: string;
    className?: string;
    images: LightboxImage[];
    ratio?: string;
    /** Plate number of the first image; numbering continues across groups. */
    firstPlate?: number;
    showCaption?: boolean;
  };

  let {
    compName = "LightboxWork",
    className,
    images,
    ratio,
    firstPlate = 1,
    showCaption = true
  }: LightboxWorkProps = $props();

  const items = $derived(
    images.map((image) => ({
      src: image?.url,
      thumb: image?.url,
      width: image?.width?.toString()
    }))
  );

  const isPortrait = (image: LightboxImage) => (image?.width ?? 1) / (image?.height ?? 1) < 1;
  const getCaption = (image: LightboxImage) =>
    showCaption ? toPlainText(image?.caption) || toPlainText(image?.customTitle) : undefined;

  /**
   * `useLightbox` opens at the index of the clicked <img>. Keyboard activation
   * targets the button itself, so re-dispatch the click on its image.
   */
  const forwardToImage = (event: MouseEvent) => {
    if (event.target instanceof HTMLImageElement) return;
    const image = (event.currentTarget as HTMLElement).querySelector("img");
    if (!image) return;
    event.stopPropagation();
    image.click();
  };
</script>

{#if images.length > 0}
  <div
    data-comp={compName}
    class={cx("lightbox-work", className)}
    data-count={images.length > 1 ? "many" : "one"}
    use:useLightbox={{ items, className: "is-dark" }}
  >
    {#each images as image, i (image?.id)}
      {@const plate = formatPlateNumber(firstPlate + i)}
      {@const caption = getCaption(image)}
      {@const alt = image?.alt ?? image?.title}
      <figure class="plate" data-portrait={isPortrait(image) ? "" : undefined}>
        <button
          type="button"
          class="plate-trigger"
          aria-label={`Enlarge plate ${plate}${alt ? `: ${alt}` : ""}`}
          onclick={forwardToImage}
        >
          <Image
            className={cx("plate-image", isPortrait(image) ? undefined : ratio)}
            index={i}
            {image}
            focalPoint={[0.5, 0]}
            lazy={true}
            sizes={images.length === 1 || i === 0 ? "(min-width: 96rem) 1440px, 94vw" : "(min-width: 48rem) 55vw, 94vw"}
            noscript={false}
          />
        </button>
        <figcaption class="plate-caption">
          <NumberDot n={firstPlate + i} size="sm" decorative={true} />
          <span class="plate-label">Plate {plate}</span>
          {#if caption}<span class="plate-text">{caption}</span>{/if}
        </figcaption>
      </figure>
    {/each}
  </div>
{/if}

<style>
  @layer components {
    .lightbox-work {
      display: grid;
      grid-template-columns: repeat(12, minmax(0, 1fr));
      column-gap: var(--col-gap);
      row-gap: clamp(2.5rem, 5vw, 4.5rem);
      align-items: start;
    }

    .plate {
      grid-column: 1 / -1;
      display: grid;
      gap: 0.75rem;
      margin: 0;
      min-inline-size: 0;
    }

    /* Many plates: a wide lead plate, then pairs that alternate 7/5 and 5/7. */
    @media (width >= 48rem) {
      [data-count="many"] > .plate:not(:first-child) {
        &:nth-child(4n + 2) {
          grid-column: 1 / span 7;
        }

        &:nth-child(4n + 3) {
          grid-column: 8 / span 5;
          margin-block-start: clamp(3rem, 8vw, 8rem);
        }

        &:nth-child(4n + 4) {
          grid-column: 2 / span 5;
        }

        &:nth-child(4n + 5) {
          grid-column: 7 / span 6;
          margin-block-start: clamp(2rem, 5vw, 5rem);
        }

        /* A lone plate at the end sits centred instead of leaving a hole. */
        &:last-child:nth-child(4n + 2),
        &:last-child:nth-child(4n + 4) {
          grid-column: 3 / span 8;
        }
      }

      .plate[data-portrait] {
        max-inline-size: 36rem;
      }

      [data-count="one"] > .plate[data-portrait] {
        justify-self: center;
        inline-size: 100%;
      }
    }

    .plate-trigger {
      display: block;
      inline-size: 100%;
      padding: 0;
      border: var(--rule-hair) solid var(--color-ink);
      background-color: var(--color-paper);
      color: inherit;
      cursor: zoom-in;
      overflow: clip;
    }

    .plate-trigger :global(.plate-image) {
      display: block;
      inline-size: 100%;
      block-size: auto;
      transition: scale 600ms var(--ease-out);
    }

    .plate-trigger:hover :global(.plate-image) {
      scale: 1.015;
    }

    .plate-caption {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      column-gap: 0.6rem;
      row-gap: 0.25rem;
      font-size: var(--text-xs);
      line-height: 1.4;

      & :global(.number-dot) {
        align-self: center;
      }
    }

    .plate-label {
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      font-variant-numeric: tabular-nums;
    }

    .plate-text {
      flex: 1 1 16rem;
      max-inline-size: var(--measure-narrow);
      font-family: var(--font-hand);
      font-size: var(--text-sm);
      color: var(--color-ink-soft);
    }

    @media (prefers-reduced-motion: reduce) {
      .plate-trigger :global(.plate-image) {
        transition: none;
      }

      .plate-trigger:hover :global(.plate-image) {
        scale: none;
      }
    }
  }

  @layer utilities {
    .plate[data-portrait] :global(.plate-image) {
      aspect-ratio: var(--aspect-portrait);
    }
  }
</style>
