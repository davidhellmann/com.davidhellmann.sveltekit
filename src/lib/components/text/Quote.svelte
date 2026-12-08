<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import Link from "#lib/components/text/Link.svelte";
  import type { Hyperlink } from "#lib/types/content.js";

  /**
   * Pull quote, written by hand into the margin of the page (Kalam), with a
   * brush quotation mark and the source set in small caps underneath.
   */
  type QuoteProps = {
    compName?: string;
    className?: string;
    quote: string;
    source?: string;
    link?: Hyperlink | undefined;
  };

  const { compName = "Quote", className, quote, source, link }: QuoteProps = $props();

  const linkUrl = $derived(link?.url && "linkStyle" in link ? link.url : undefined);
</script>

{#if quote}
  <figure data-comp={compName} class={cx("quote", className)}>
    <span class="mark" aria-hidden="true">“</span>
    <blockquote class="blockquote">
      <p>{quote}</p>
    </blockquote>
    {#if source}
      <figcaption class="source">
        <span class="dash" aria-hidden="true">—</span>
        {#if linkUrl}
          <Link href={linkUrl} text={source} variant="inline" className="source-link" />
        {:else}
          {source}
        {/if}
      </figcaption>
    {/if}
  </figure>
{/if}

<style>
  @layer components {
    .quote {
      position: relative;
      display: grid;
      gap: 1rem;
      margin: 0;
      padding-block: clamp(1.5rem, 4vw, 3rem);
      padding-inline-start: clamp(2.25rem, 5vw, 4.5rem);
    }

    .mark {
      position: absolute;
      inset-block-start: clamp(0.5rem, 2vw, 1.25rem);
      inset-inline-start: 0;
      font-family: var(--font-display);
      font-weight: 900;
      font-size: clamp(4.5rem, 9vw, 8rem);
      line-height: 0.8;
    }

    .blockquote {
      margin: 0;
      font-family: var(--font-hand);
      font-weight: 700;
      font-size: var(--text-2xl);
      line-height: 1.22;
      text-wrap: balance;
      rotate: -0.8deg;
      transform-origin: left top;
    }

    .source {
      display: flex;
      align-items: baseline;
      gap: 0.5em;
      font-family: var(--font-body);
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
    }

    .quote :global(.source-link) {
      font-size: inherit;
      letter-spacing: inherit;
    }
  }
</style>
