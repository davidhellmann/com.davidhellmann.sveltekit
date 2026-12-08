<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import Caption from "#lib/components/text/Caption.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import type { Snippet } from "svelte";

  type FigureVariant = "default" | "boxed";

  /**
   * A figure with a handwritten caption underneath.
   * `boxed` frames the content in a hairline plate (square corners, no tint).
   */
  type FigureProps = {
    compName?: string;
    className?: string;
    headline?: string;
    text?: string;
    source?: string;
    sourceUrl?: string;
    html?: string;
    variant?: FigureVariant;
    children?: Snippet;
  };

  const {
    compName = "Figure",
    className,
    headline,
    text,
    source,
    sourceUrl,
    html,
    children,
    variant = "boxed"
  }: FigureProps = $props();
</script>

<figure data-comp={compName} data-variant={variant} class={cx("figure", className)}>
  {@render children?.()}
  {#if text}
    <Caption {text} {headline} {source} {sourceUrl} className="figure-caption" />
  {:else if html}
    <figcaption class="figure-html">
      <RichText {html} className="figure-richtext" />
    </figcaption>
  {/if}
</figure>

<style>
  @layer components {
    .figure {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      margin: 0;

      &[data-variant="boxed"] {
        padding: clamp(0.75rem, 2vw, 1.25rem);
        border: var(--rule-hair) solid currentColor;
      }
    }

    .figure-html {
      max-inline-size: var(--measure);
    }

    .figure :global(.figure-richtext) {
      font-family: var(--font-hand);
      font-size: var(--text-sm);
      line-height: 1.4;
    }
  }
</style>
