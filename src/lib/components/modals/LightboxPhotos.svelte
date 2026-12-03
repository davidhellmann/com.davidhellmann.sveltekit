<script lang="ts">
  import Image from "#lib/components/media/Image.svelte";
  import Exif from "#lib/components/text/Exif.svelte";
  import type { ComponentProps } from "svelte";
  import { cx } from "#lib/utils/classNames.js";
  import { useLightbox } from "#lib/actions/action.lightbox.js";
  import "#lib/styles/lightbox.css";

  type LightboxPhotosProps = {
    compName?: string;
    className?: string;
    images: ComponentProps<typeof Image>["image"][];
    ratio?: string;
    galleryId?: string;
  };

  let { compName = "LightboxPhotos", className, images, ratio }: LightboxPhotosProps = $props();

  const items = $derived(
    images.map((image) => ({
      src: image?.url,
      thumb: image?.url,
      width: image?.width?.toString()
    }))
  );
</script>

{#if images}
  <ul
    data-comp={compName}
    class={cx("lightbox-photos", className)}
    use:useLightbox={{ items, showThumbs: false, className: "is-photos" }}
  >
    {#each images as image, i (image?.id)}
      <li class="item cq-container">
        <div class="media-frame">
          <Image
            className={cx("photo-image", ratio)}
            noscript={false}
            {image}
            index={i}
            lazy={i > 0}
            fetchPriority={i === 0 ? "high" : "auto"}
            sizes="(min-width: 1024px) 33vw, 50vw"
          />
        </div>
        {#if image?.__typename === "images_Asset" && image?.exif}
          <Exif className="photo-exif" showCamera={false} spacing="compact" exif={image?.exif} />
        {/if}
      </li>
    {/each}
  </ul>
{/if}

<style>
  @layer components {
    .lightbox-photos {
      columns: 2;
      gap: calc(var(--spacing) * 4);
      pointer-events: none;

      @media (width >= 64rem) {
        columns: 3;
        gap: calc(var(--spacing) * 8);
      }

      & > :global(:not(:last-child)) {
        margin-block-end: calc(var(--spacing) * 4);

        @media (width >= 48rem) {
          margin-block-end: calc(var(--spacing) * 8);
        }
      }
    }

    .item {
      position: relative;
      cursor: zoom-in;
      display: flex;
      flex-direction: column;
      flex-wrap: nowrap;
      align-items: center;
      break-inside: avoid;

      &:hover {
        & :global(.photo-image) {
          scale: 1.05;
        }

        & :global(.photo-exif) {
          translate: 0 0;
          opacity: 1;
        }
      }
    }

    .media-frame {
      overflow: hidden;
      inline-size: 100%;
    }

    .item :global(.photo-image) {
      inline-size: 100%;
      pointer-events: auto;
      cursor: zoom-in;
      transition:
        transform var(--default-transition-duration) var(--default-transition-timing-function),
        scale var(--default-transition-duration) var(--default-transition-timing-function);
    }

    .item :global(.photo-exif) {
      position: absolute;
      inset-block-end: calc(var(--spacing) * 4);
      inset-inline: calc(var(--spacing) * 4);
      background-color: var(--color-white);
      padding: calc(var(--spacing) * 2);
      transition: all var(--default-transition-duration) var(--default-transition-timing-function);
      translate: 0 calc(var(--spacing) * 12);
      opacity: 0;
    }
  }
</style>
