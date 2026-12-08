<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import { illustrations, type IllustrationName } from "#lib/illustrations/manifest.js";

  /**
   * Generated ink illustration (black line art on white), served as AVIF with a
   * WebP fallback. The white paper is multiplied away so the drawing sits on any
   * tint; on ink pages it is inverted (see `.ink-art` in layout.css).
   * Assets are built by `scripts/build-illustrations.mjs`.
   */
  type InkIllustrationProps = {
    compName?: string;
    className?: string;
    name: IllustrationName;
    /** Empty string = decorative. */
    alt?: string;
    sizes?: string;
    priority?: boolean;
  };

  const {
    compName = "InkIllustration",
    className,
    name,
    alt = "",
    sizes = "(min-width: 64rem) 40vw, 90vw",
    priority = false
  }: InkIllustrationProps = $props();

  let art = $derived(illustrations[name]);
  let avifSrcset = $derived(art.sources.map((s) => `${s.avif} ${s.width}w`).join(", "));
  let webpSrcset = $derived(art.sources.map((s) => `${s.webp} ${s.width}w`).join(", "));
  let fallback = $derived(art.sources[0].webp);
</script>

<picture class={cx("ink-illustration", className)} data-comp={compName} data-name={name}>
  <source type="image/avif" srcset={avifSrcset} {sizes} />
  <source type="image/webp" srcset={webpSrcset} {sizes} />
  <img
    class="ink-art"
    src={fallback}
    {alt}
    width={art.width}
    height={art.height}
    loading={priority ? "eager" : "lazy"}
    decoding={priority ? "sync" : "async"}
    fetchpriority={priority ? "high" : undefined}
  />
</picture>

<style>
  @layer components {
    .ink-illustration {
      display: block;
    }

    img {
      display: block;
      inline-size: 100%;
      block-size: auto;
    }
  }
</style>
