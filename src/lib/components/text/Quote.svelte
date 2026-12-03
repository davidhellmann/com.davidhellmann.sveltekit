<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import Link from "#lib/components/text/Link.svelte";
  import type { Hyperlink } from "#lib/types/content.js";
  import type { ComponentProps } from "svelte";

  type QuoteProps = {
    compName?: string;
    className?: string;
    quote: string;
    source?: string;
    link?: Hyperlink | undefined;
  };

  const { compName = "Quote", className, quote, source, link }: QuoteProps = $props();
</script>

{#if quote}
  <div data-comp={compName} class={cx("quote-wrapper stack-8", className)}>
    <blockquote class="blockquote">
      <p>{quote}</p>
    </blockquote>
    {#if source}
      <p class="source">
        {#if !link}
          {source}
        {:else if link?.url && "linkStyle" in link}
          <Link
            href={link.url}
            text={source ?? link.text}
            icon="arrow-right-outline"
            variant={link.linkStyle as ComponentProps<typeof Link>["variant"]}
            className="source-link"
          />
        {/if}
      </p>
    {/if}
  </div>
{/if}

<style>
  @layer components {
    .quote-wrapper {
      display: flex;
      flex-direction: column;
      padding-block: calc(var(--spacing) * 16);
    }

    .blockquote {
      font-size: var(--text-5xl);
      line-height: var(--text-5xl--line-height);
      text-wrap: balance;
      font-family: var(--font-serif);
      font-weight: var(--font-weight-bold);
      color: var(--color-neutral-700);
      position: relative;
      z-index: 10;

      @media (width >= 48rem) {
        line-height: 0.9;
      }

      &::after {
        content: "";
        position: absolute;
        inset-inline-start: 0;
        inset-block-start: calc(var(--spacing) * 24);
        inline-size: calc(var(--spacing) * 56);
        block-size: 100%;
        background-color: var(--color-neutral-300);
        translate: -33.333% 0;
        z-index: -10;
      }
    }

    .source {
      font-size: var(--text-lg);
      line-height: var(--text-lg--line-height);
      color: var(--color-neon-green);
      position: relative;
      z-index: 10;
    }

    .source :global(.source-link) {
      font-size: var(--text-lg);
      line-height: var(--text-lg--line-height);
    }
  }
</style>
