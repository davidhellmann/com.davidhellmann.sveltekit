<script lang="ts">
  import Image from "#lib/components/media/Image.svelte";
  import type { ComponentProps } from "svelte";
  import { cx } from "#lib/utils/classNames.js";
  import Grid from "#lib/components/containers/Grid.svelte";
  import { useLightbox } from "#lib/actions/action.lightbox.js";
  import { useWaypoint } from "#lib/actions/action.waypoint.js";
  import { jp } from "#lib/data/japanese.js";

  /**
   * Gallery teaser: the first three plates (grayscale until hovered) and an ink
   * label that opens the full set. LightGallery itself is loaded lazily by the action.
   */
  type LightboxProps = {
    compName?: string;
    className?: string;
    images: ComponentProps<typeof Image>["image"][];
    ratio?: string;
  };

  let { compName = "Lightbox", className, images, ratio = "aspect-landscape" }: LightboxProps = $props();

  const items = $derived(
    images.map((image) => ({
      src: image?.url,
      thumb: image?.url,
      width: image?.width?.toString(),
      srcset: image?.srcset
    }))
  );

  const plateLabel = $derived(`${images.length} ${images.length === 1 ? "photo" : "photos"}`);
</script>

{#if images}
  <div
    data-comp={compName}
    class={cx("lightbox is-inkDraw", className)}
    use:useLightbox={{ items }}
    use:useWaypoint
    data-waypoint
    data-waypoint-target
  >
    <Grid columns="image-gallery" gap={4}>
      {#each images.slice(0, 3) as image, i (image?.id ?? i)}
        <div class="ink-sheet" style:--ink-i={i}><Image index={i} {image} className={ratio} noscript={false} /></div>
      {/each}
    </Grid>
    <button type="button" class="open" data-index="0">
      <span class="jp" lang="ja" aria-hidden="true">{jp.photoSet}</span>
      <span>Open gallery</span>
      <span class="count">{plateLabel}</span>
    </button>
  </div>
{/if}

<style>
  @layer components {
    .lightbox {
      position: relative;
      cursor: zoom-in;
    }

    .lightbox :global(img) {
      filter: grayscale(1) contrast(1.05);
      transition: filter 450ms var(--ease-out);
    }

    .lightbox:is(:hover, :focus-within) :global(img) {
      filter: none;
    }

    .open {
      position: absolute;
      inset-block-end: clamp(0.75rem, 2.5vw, 2rem);
      inset-inline-start: clamp(0.75rem, 2.5vw, 2rem);
      display: inline-flex;
      align-items: baseline;
      gap: 0.75em;
      padding: 0.8em 1.1em 0.75em;
      border: 0;
      background-color: var(--color-ink);
      color: var(--color-paper);
      font-family: var(--font-body);
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
      cursor: pointer;

      &:hover,
      &:focus-visible {
        text-decoration: underline var(--rule-thin);
        text-underline-offset: 0.35em;
      }

      &:focus-visible {
        outline-color: var(--color-paper);
        outline-offset: -5px;
      }
    }

    .jp {
      font-family: var(--font-jp);
      font-weight: 400;
      letter-spacing: 0.1em;
    }

    .count {
      font-weight: 500;
      font-variant-numeric: tabular-nums;
    }

    @media (prefers-reduced-motion: reduce) {
      .lightbox :global(img) {
        transition: none;
      }
    }
  }
</style>
