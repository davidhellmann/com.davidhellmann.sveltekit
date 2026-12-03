<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { ComponentProps } from "svelte";
  import Image from "#lib/components/media/Image.svelte";
  import Headline from "#lib/components/text/Headline.svelte";
  import Exif from "#lib/components/text/Exif.svelte";
  import Polaroid from "#lib/components/decorative/Polaroid.svelte";
  import { getRandomNumberFromRange } from "#lib/utils/getRandomNumberFromRange.js";

  type CardPhotosProps = {
    compName?: string;
    className?: string;
    headline: string;
    url: string;
    image: ComponentProps<typeof Image>["image"];
    fetchPriority?: ComponentProps<typeof Image>["fetchPriority"];
  };

  let { compName = "CardPhotos", className, headline, url, image, fetchPriority = "auto" }: CardPhotosProps = $props();
  const _headline = $derived(headline?.split(" (")?.[0] ?? headline);
  const rotation = getRandomNumberFromRange(-4, 4);
</script>

{#if _headline && url}
  <a
    href={url}
    class={cx("card-photos", className)}
    style={`rotate: ${rotation}deg;`}
    data-comp={compName}
    data-waypoint-target
  >
    {#if image}
      <Polaroid>
        <div class="image-frame">
          <Image {image} {fetchPriority} noscript={false} className="photo-card-image aspect-instagram" />
        </div>
        <div class="content">
          {#if image?.__typename === "images_Asset" && image?.exif}
            <Exif exif={image?.exif} showSettings={false} spacing="compact" className="photo-card-exif" />
          {/if}
          <Headline text={_headline} className="photo-card-headline" />
        </div>
      </Polaroid>
    {/if}
  </a>
{/if}

<style>
  @layer components {
    .card-photos {
      display: block;
      position: relative;
      font-family: var(--font-mono);
      container-type: inline-size;

      &:hover :global(.photo-card-image) {
        scale: 1.05;
      }
    }

    .image-frame {
      inline-size: 100%;
      overflow: hidden;
    }

    .card-photos :global(.photo-card-image) {
      transition: all var(--default-transition-duration) var(--default-transition-timing-function);
    }

    .content {
      padding-inline: calc(var(--spacing) * 3);
      padding-block: calc(var(--spacing) * 2) calc(var(--spacing) * 4);
    }

    .card-photos :global(.photo-card-exif) {
      color: var(--color-neutral-700);
    }

    .card-photos :global(.photo-card-headline) {
      color: var(--color-neutral-500);
      margin-block-start: var(--spacing);
      display: -webkit-box;
      -webkit-line-clamp: 1;
      line-clamp: 1;
      -webkit-box-orient: vertical;
      overflow: hidden;
      font-size: var(--text-sm);
      line-height: var(--text-sm--line-height);
      font-family: var(--font-mono);
      font-weight: var(--font-weight-semibold);
    }
  }
</style>
