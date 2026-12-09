<script lang="ts">
  import Image from "#lib/components/media/Image.svelte";
  import Grid from "#lib/components/containers/Grid.svelte";
  import Lightbox from "#lib/components/modals/Lightbox.svelte";
  import ImageGridCalculated from "#lib/components/containers/ImageGridCalculated.svelte";
  import Caption from "#lib/components/text/Caption.svelte";
  import { useWaypoint } from "#lib/actions/action.waypoint.js";
  import type { ComponentProps } from "svelte";

  /**
   * Image sets as book plates: grayscale until hovered (hover devices only), optional
   * handwritten captions.
   */
  type BlockImage = {
    compName?: string;
    images: ComponentProps<typeof Image>["image"][];
    /** CMS crop ratio; ignored in grids so images keep their full proportions. */
    ratio?: string;
    showCaption?: boolean;
    imagesViewMode?: string;
  };

  const { compName = "BlockImages", images, showCaption, imagesViewMode }: BlockImage = $props();

  type Columns = 1 | 2 | 3 | 4 | 5 | 6;

  const columns = $derived.by((): Columns => {
    const parsed = Number.parseInt(imagesViewMode?.replace("grid-cols-", "") ?? "", 10);
    return ([1, 2, 3, 4, 5, 6] as const).find((value) => value === parsed) ?? 1;
  });

  const getCaption = (image: ComponentProps<typeof Image>["image"]) =>
    showCaption ? image?.caption || image?.customTitle || undefined : undefined;
</script>

{#if images}
  <div data-comp={compName} class="block-images cq-container" data-width="popout">
    {#if imagesViewMode && imagesViewMode.startsWith("grid-cols-")}
      <Grid {columns} gap={8}>
        {#each images as image, index (image?.id ?? index)}
          {@const caption = getCaption(image)}
          <figure
            class="plate is-inkDraw"
            style:--ink-i={index % columns}
            use:useWaypoint
            data-waypoint
            data-waypoint-target
          >
            <div class="plate-frame ink-sheet">
              <Image {image} />
            </div>
            {#if caption}
              <Caption text={caption} source={image?.source} size="sm" className="plate-caption" />
            {/if}
          </figure>
        {/each}
      </Grid>
    {:else if imagesViewMode === "gallery"}
      <Lightbox {images} ratio="aspect-landscape" />
    {:else if imagesViewMode === "grid-calculated"}
      <ImageGridCalculated {images} />
    {/if}
  </div>
{/if}

<style>
  @layer components {
    .plate {
      display: grid;
      align-content: start;
      gap: 1.25rem;
      margin: 0;
    }

    .plate-frame :global(img) {
      inline-size: 100%;
      block-size: auto;
    }

    .plate-frame :global(img) {
      display: block;
      /* Not a link: touch devices would never see colour, so grey only where hover exists. */
      @media (hover: hover) {
        filter: grayscale(1) contrast(1.05);
      }
      transition: filter 450ms var(--ease-out);
    }

    .plate:hover .plate-frame :global(img) {
      filter: none;
    }

    @media (prefers-reduced-motion: reduce) {
      .plate-frame :global(img) {
        transition: none;
      }
    }
  }
</style>
