<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import Caption from "#lib/components/text/Caption.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import type { Snippet } from "svelte";

  type FigureVariant = "default" | "boxed";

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
    <RichText {html} className="figure-richtext" />
  {/if}
</figure>

<style>
  @layer components {
    .figure {
      display: flex;
      flex-direction: column;
      gap: calc(var(--spacing) * 8);

      @media (width >= 48rem) {
        gap: var(--spacing-fluid);
      }

      &[data-variant="boxed"] {
        background-color: color-mix(in oklch, var(--color-neutral-300) 60%, transparent);
        border-radius: var(--radius-3xl);

        & :global(.figure-caption),
        & :global(.figure-richtext) {
          padding-block-end: calc(var(--spacing) * 8);
          padding-inline: calc(var(--spacing) * 8);

          @media (width >= 48rem) {
            padding-block-end: var(--spacing-fluid);
            padding-inline: var(--spacing-fluid);
          }
        }
      }
    }

    .figure :global(.figure-richtext) {
      font-size: var(--text-sm);
      line-height: var(--text-sm--line-height);
    }
  }
</style>
