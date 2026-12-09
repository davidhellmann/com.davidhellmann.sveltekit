<script lang="ts">
  import Image from "#lib/components/media/Image.svelte";
  import type { ComponentProps } from "svelte";
  import { cx } from "#lib/utils/classNames.js";
  import { useWaypoint } from "#lib/actions/action.waypoint.js";

  /**
   * A row of plates whose widths follow each image's aspect ratio, so mixed
   * portrait/landscape images share one baseline like a printed photo spread.
   */
  type ImageGridCalculatedProps = {
    compName?: string;
    className?: string;
    images: ComponentProps<typeof Image>["image"][];
  };

  let { compName = "ImageGridCalculated", className, images }: ImageGridCalculatedProps = $props();
</script>

{#if images}
  <div data-comp={compName} class={cx("calculated-grid", className)}>
    {#each images as image, index (image?.id ?? index)}
      {#if image && image?.width && image?.height}
        <div
          class="cell ink-sheet is-inkDraw"
          style={`--ratio: ${image.width} / ${image.height};`}
          style:--ink-i={index % 3}
          use:useWaypoint
          data-waypoint
          data-waypoint-target
        >
          <Image {image} className="calc-image" noscript={false} />
        </div>
      {/if}
    {/each}
  </div>
{/if}

<style>
  @layer components {
    .calculated-grid {
      display: flex;
      flex-direction: column;
      flex-wrap: nowrap;
      gap: calc(var(--spacing) * 4);

      @media (width >= 48rem) {
        gap: calc(var(--spacing) * 6);
      }

      @media (width >= 64rem) {
        flex-direction: row;
      }
    }

    .cell {
      flex-basis: 0;
      flex-grow: calc(var(--ratio) * 2);
      aspect-ratio: var(--ratio);
    }

    .calculated-grid :global(.calc-image) {
      display: block;
      inline-size: 100%;
      block-size: 100%;
      filter: grayscale(1) contrast(1.05);
      transition: filter 450ms var(--ease-out);
    }

    .cell:hover :global(.calc-image) {
      filter: none;
    }

    @media (prefers-reduced-motion: reduce) {
      .calculated-grid :global(.calc-image) {
        transition: none;
      }
    }
  }
</style>
