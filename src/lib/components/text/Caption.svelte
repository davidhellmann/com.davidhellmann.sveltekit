<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import Headline from "#lib/components/text/Headline.svelte";
  import PlainText from "#lib/components/text/PlainText.svelte";

  type CaptionTags = "figcaption" | "div";
  type CaptionSize = "sm" | "base";

  type FigcaptionProps = {
    compName?: string;
    className?: string;
    headline?: string | undefined;
    text: string;
    tag?: CaptionTags;
    size?: CaptionSize;
    source?: string | undefined;
    sourceUrl?: string | undefined;
  };

  const {
    compName = "Caption",
    className,
    headline,
    text,
    tag = "figcaption",
    size,
    source,
    sourceUrl
  }: FigcaptionProps = $props();
</script>

{#if text}
  <svelte:element this={tag} data-comp={compName} data-size={size} class={cx("caption", className)}>
    {#if headline}
      <Headline text={headline} tag="h3" className="caption-headline" />
    {/if}

    <PlainText className="caption-text" {text} />

    {#if source && !sourceUrl}
      <PlainText className="caption-source" text={source} />
    {/if}
  </svelte:element>
{/if}

<style>
  @layer components {
    .caption {
      display: flex;
      flex-direction: column;
      gap: var(--spacing);

      &[data-size="sm"] {
        font-size: var(--text-xs);
        line-height: var(--text-xs--line-height);
      }

      &[data-size="base"] {
        font-size: var(--text-base);
        line-height: var(--text-base--line-height);
      }
    }

    .caption :global(.caption-source) {
      font-weight: var(--font-weight-semibold);
    }
  }
</style>
