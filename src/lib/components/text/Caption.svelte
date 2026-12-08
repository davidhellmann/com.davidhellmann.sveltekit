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
      <Headline text={headline} tag="h3" preset="h6" className="caption-headline" />
    {/if}

    <PlainText className="caption-text" {text} />

    {#if source && sourceUrl}
      <p class="caption-source"><a href={sourceUrl} rel="noopener">{source}</a></p>
    {:else if source}
      <PlainText className="caption-source" text={source} />
    {/if}
  </svelte:element>
{/if}

<style>
  @layer components {
    /* Handwritten caption under a plate or figure. */
    .caption {
      display: flex;
      flex-direction: column;
      gap: 0.2em;
      max-inline-size: var(--measure);
      font-family: var(--font-hand);
      font-size: var(--text-sm);
      line-height: 1.4;

      &[data-size="sm"] {
        font-size: var(--text-xs);
      }

      &[data-size="base"] {
        font-size: var(--text-base);
      }
    }

    .caption :global(.caption-headline) {
      font-family: var(--font-body);
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
    }

    .caption :global(.caption-source) {
      font-family: var(--font-body);
      font-size: var(--text-xs);
      font-weight: 600;
    }

    .caption-source a {
      color: inherit;
      text-decoration: underline var(--rule-hair);
      text-underline-offset: 0.2em;
    }
  }
</style>
