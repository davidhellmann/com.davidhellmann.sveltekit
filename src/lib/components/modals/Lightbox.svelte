<script lang="ts">
  import Image from "#lib/components/media/Image.svelte";
  import type { ComponentProps } from "svelte";
  import { cx } from "#lib/utils/classNames.js";
  import Grid from "#lib/components/containers/Grid.svelte";
  import { useLightbox } from "#lib/actions/action.lightbox.js";
  import "#lib/styles/lightbox.css";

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
</script>

{#if images}
  <div data-comp={compName} class={cx("lightbox", className)} use:useLightbox={{ items }}>
    <Grid columns="image-gallery" gap={0}>
      {#each images.slice(0, 3) as image, i (image?.id)}
        <Image index={i} {image} className={ratio} noscript={false} />
      {/each}
      <span class="gallery-button">Open Gallery ({images.length})</span>
    </Grid>
  </div>
{/if}

<style>
  @layer components {
    .lightbox {
      position: relative;
      cursor: pointer;
    }

    .gallery-button {
      font-family: var(--font-mono);
      position: absolute;
      background-color: var(--color-neon-pink);
      color: var(--color-white);
      padding-inline: calc(var(--spacing) * 4);
      padding-block: calc(var(--spacing) * 2);
      font-size: var(--text-xs);
      line-height: var(--text-xs--line-height);
      inset-block-end: calc(var(--spacing) * 6);
      inset-inline-start: 50%;
      translate: -50% 0;
      border-radius: var(--radius-lg);

      @media (width >= 48rem) {
        translate: 0 0;
        inset-inline-start: calc(var(--spacing) * 6);
      }

      @media (width >= 64rem) {
        inset-block-end: calc(var(--spacing) * 12);
        inset-inline-start: calc(var(--spacing) * 12);
      }
    }
  }
</style>
