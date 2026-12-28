<script lang="ts">
  import BrowserBar from "#lib/components/media/BrowserBar.svelte";
  import Image from "#lib/components/media/Image.svelte";
  import type { ComponentProps } from "svelte";
  import { cx } from "#lib/utils/classNames.js";
  import Grid from "#lib/components/containers/Grid.svelte";
  import { useLightbox } from "#lib/actions/action.lightbox.js";

  type LightboxWorkProps = {
    compName?: string;
    className?: string;
    images: ComponentProps<typeof Image>["image"][];
    ratio?: string;
  };

  let { compName = "LightboxWork", className, images, ratio }: LightboxWorkProps = $props();

  const items = $derived(
    images.map((image) => ({
      src: image?.url,
      thumb: image?.url,
      width: image?.width?.toString()
    }))
  );

  const isPortrait = (image: ComponentProps<typeof Image>["image"]) => (image?.width ?? 1) / (image?.height ?? 1) < 1;
</script>

{#if images}
  <div data-comp={compName} class={cx("lightbox-work", className)} use:useLightbox={{ items, className: "is-dark" }}>
    <Grid columns="work-gallery" gap="fluid">
      {#each images as image, i (image?.id)}
        <div class="card" data-portrait={isPortrait(image) ? "" : undefined}>
          <BrowserBar />
          <Image
            className={cx("work-image", isPortrait(image) ? undefined : ratio)}
            index={i}
            {image}
            focalPoint={[0.5, 0]}
            lazy={i > 0}
            fetchPriority={i === 0 ? "high" : "auto"}
            sizes="(min-width: 1024px) 50vw, 100vw"
            noscript={false}
          />
        </div>
      {/each}
    </Grid>
  </div>
{/if}

<style>
  @layer components {
    .lightbox-work {
      position: relative;
      cursor: pointer;
      border-top-left-radius: var(--radius-3xl);
      border-top-right-radius: var(--radius-3xl);
    }

    .card {
      break-inside: avoid;
      overflow: clip;
      border-radius: var(--radius-xl);
      display: flex;
      flex-direction: column;
      background-color: var(--color-black);
      box-shadow:
        0 0 0 1px var(--color-neutral-800),
        0 20px 25px -5px var(--color-black),
        0 8px 10px -6px var(--color-black);
      transition: all var(--default-transition-duration) var(--default-transition-timing-function);

      &:hover {
        box-shadow:
          0 0 0 1px var(--color-neutral-800),
          0 25px 50px -12px var(--color-black);
        translate: 0 calc(var(--spacing) * -0.5);

        & :global(.dot-close) {
          background-color: red;
        }
        & :global(.dot-min) {
          background-color: orange;
        }
        & :global(.dot-max) {
          background-color: green;
        }
      }

      &[data-portrait] :global(.work-image) {
        aspect-ratio: 1 / 1;

        @media (width >= 48rem) {
          aspect-ratio: var(--aspect-portrait);
        }
      }
    }

    .card :global(.work-image) {
      inline-size: 100%;
      block-size: 100%;
    }
  }
</style>
