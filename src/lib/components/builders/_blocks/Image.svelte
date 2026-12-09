<script lang="ts">
  import Image from "#lib/components/media/Image.svelte";
  import Caption from "#lib/components/text/Caption.svelte";
  import { useWaypoint } from "#lib/actions/action.waypoint.js";
  import type { ComponentProps } from "svelte";

  type BlockImage = {
    compName?: string;
    image?: ComponentProps<typeof Image>["image"];
    className?: string;
    width?: string;
    showCaption?: boolean;
  };

  const { compName = "BlockImage", image, width, className, showCaption }: BlockImage = $props();

  /** CMS width → ContentBuilder measure. */
  const widthMap: Record<string, "full" | "wide" | "content"> = {
    full: "full",
    wide: "wide",
    content: "content"
  };

  const dataWidth = $derived(widthMap[width ?? "full"] ?? "full");
  const captionText = $derived(image?.caption || image?.customTitle || undefined);
</script>

{#if image}
  <figure
    class="block-image is-inkDraw"
    data-comp={compName}
    data-width={dataWidth}
    use:useWaypoint
    data-waypoint
    data-waypoint-target
  >
    <div class="ink-sheet"><Image {image} {className} /></div>
    {#if showCaption && captionText}
      <Caption text={captionText} source={image.source} className="plate-caption block-image-caption" />
    {/if}
  </figure>
{/if}

<style>
  @layer components {
    .block-image {
      display: grid;
      gap: 0.75rem;
      margin: 0;

      &[data-width="full"] :global(.block-image-caption) {
        padding-inline: var(--padding-left) var(--padding-right);
      }
    }
  }
</style>
