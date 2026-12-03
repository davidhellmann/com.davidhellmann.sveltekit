<script lang="ts">
  import Image from "#lib/components/media/Image.svelte";
  import type { ComponentProps } from "svelte";
  import { cx } from "#lib/utils/classNames.js";
  import Grid from "#lib/components/containers/Grid.svelte";
  import { useLightbox } from "#lib/actions/action.lightbox.js";
  import "#lib/styles/lightbox.css";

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
          <span class="browser">
            <span class="dot dot-close"></span>
            <span class="dot dot-min"></span>
            <span class="dot dot-max"></span>
          </span>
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

        & .dot-close {
          background-color: red;
        }
        & .dot-min {
          background-color: orange;
        }
        & .dot-max {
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

    .browser {
      background-color: var(--color-neutral-900);
      border-top-left-radius: var(--radius-lg);
      border-top-right-radius: var(--radius-lg);
      block-size: calc(var(--spacing) * 8);
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: var(--spacing);
      padding-inline-start: calc(var(--spacing) * 4);
    }

    .dot {
      display: block;
      border-radius: var(--radius-full);
      inline-size: calc(var(--spacing) * 2);
      block-size: calc(var(--spacing) * 2);
      background-color: var(--color-neutral-700);
      transition: background-color var(--default-transition-duration) var(--default-transition-timing-function);
    }
  }
</style>
