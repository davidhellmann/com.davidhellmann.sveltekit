<script lang="ts">
  import Image from "#lib/components/media/Image.svelte";
  import type { ComponentProps } from "svelte";
  import { cx } from "#lib/utils/classNames.js";

  type ImageGridCalculatedProps = {
    compName?: string;
    className?: string;
    images: ComponentProps<typeof Image>["image"][];
  };

  let { compName = "Lightbox", className, images }: ImageGridCalculatedProps = $props();
</script>

{#if images}
  <div data-comp={compName} class={cx("calculated-grid", className)}>
    {#each images.slice(0, images.length) as image (image?.id)}
      {#if image && image?.width && image?.height}
        <div
          style={`--ratio: ${image?.width} / ${image?.height}; flex-basis: 0; aspect-ratio: var(--ratio); flex-grow: calc(var(--ratio) * 2);`}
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
        gap: calc(var(--spacing) * 8);
      }

      @media (width >= 64rem) {
        flex-direction: row;
      }
    }

    .calculated-grid :global(.calc-image) {
      inline-size: 100%;
      block-size: 100%;
    }
  }
</style>
