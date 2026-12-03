<script module lang="ts">
  import type { ImageAsset } from "#lib/types/content.js";

  export type Asset = ImageAsset;
</script>

<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";

  type ObjectFit = "cover" | "contain" | "fill" | "none" | "scale-down";
  type FetchPriority = "auto" | "high" | "low";
  type ImageAnimate = "unset" | "fade";

  type ImageProps = {
    compName?: string;
    className?: string;
    image?: Asset;
    lazy?: boolean;
    fetchPriority?: FetchPriority;
    preload?: boolean;
    objectFit?: ObjectFit;
    animate?: ImageAnimate;
    focalPoint?: number[];
    alt?: string;
    srcset?: string;
    src?: string;
    sizes?: string;
    width?: number;
    height?: number;
    noscript?: boolean;
    decorative?: boolean;
    index?: number | undefined;
  };

  let {
    compName = "Image",
    className,
    image = undefined,
    lazy = true,
    fetchPriority = "auto",
    preload = false,
    objectFit = "cover",
    animate = "unset",
    alt = "",
    focalPoint,
    src,
    sizes,
    srcset,
    width,
    height,
    noscript = false,
    decorative = false,
    index = undefined
  }: ImageProps = $props();

  const focalPointCoordinates = $derived({
    x: focalPoint?.[0] ?? image?.focalPoint?.[0] ?? 0.5,
    y: focalPoint?.[1] ?? image?.focalPoint?.[1] ?? 0.5
  });

  const role = $derived(decorative ? "presentation" : undefined);

  const resolvedSrc = $derived(image?.url ?? src);
  const resolvedWidth = $derived(image?.width ?? width);
  const resolvedHeight = $derived(image?.height ?? height);
  const resolvedSrcset = $derived(image?.srcset ?? srcset);
  const resolvedAlt = $derived(!decorative ? (image?.alt ?? image?.title ?? alt) : "");
  const resolvedLazy = $derived(!resolvedSrc ? false : lazy);

  const attr = $derived({
    width: resolvedWidth,
    height: resolvedHeight,
    style: `object-fit: ${objectFit}; object-position: ${focalPointCoordinates.x * 100}% ${focalPointCoordinates.y * 100}%;`
  });

  const getSizes = (customSizes: string | undefined, currentSrcset: string | undefined, isLazy: boolean) => {
    if (customSizes) return customSizes;
    if (!currentSrcset) return undefined;
    return isLazy ? "auto" : "100vw";
  };

  const resolvedSizes = $derived(getSizes(sizes, resolvedSrcset, resolvedLazy));
</script>

<svelte:head>
  {#if preload && resolvedSrc}
    <link
      rel="preload"
      as="image"
      href={resolvedSrcset ? undefined : resolvedSrc}
      imagesrcset={resolvedSrcset}
      imagesizes={resolvedSizes}
      fetchpriority={fetchPriority === "auto" ? undefined : fetchPriority}
    />
  {/if}
</svelte:head>

{#snippet noScriptTag()}
  <noscript>
    <img src={resolvedSrc} alt={resolvedAlt} />
  </noscript>
{/snippet}

{#snippet imgTag()}
  <img
    data-index={index}
    data-comp={compName}
    data-animate={animate}
    class={cx("media-image", className)}
    {...attr}
    alt={resolvedAlt}
    src={resolvedSrc}
    srcset={resolvedSrcset}
    loading={resolvedLazy ? "lazy" : "eager"}
    fetchpriority={fetchPriority === "auto" ? undefined : fetchPriority}
    sizes={resolvedSizes}
    {role}
  />
{/snippet}

{@render imgTag()}
{#if noscript}
  {@render noScriptTag()}
{/if}

<style>
  @layer components {
    .media-image {
      inline-size: 100%;

      &[data-animate="fade"] {
        transition: all 500ms var(--ease-in);
      }
    }
  }
</style>
