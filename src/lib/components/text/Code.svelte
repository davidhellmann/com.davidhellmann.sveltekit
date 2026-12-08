<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import Figure from "#lib/components/blocks/Figure.svelte";

  /**
   * Code listing as an ink-black plate: file name + language on a running line,
   * JetBrains Mono, line numbers in the gutter, handwritten caption below.
   * Syntax colours from the server highlighter are pressed to greyscale so the
   * page stays black & white while keeping tonal contrast between tokens.
   */
  type CodeProps = {
    compName?: string;
    className?: string;
    code: string;
    language: string;
    name?: string;
    html?: string;
    highlightedHtml?: string;
  };

  const { compName = "Code", className, code, language = "js", name, html, highlightedHtml }: CodeProps = $props();
</script>

{#if code && language}
  <div data-comp={compName} class={cx("code-block", className)}>
    <Figure {html} variant="default">
      <div class="sheet">
        <div class="head">
          <span class="name">{name ?? "Listing"}</span>
          <span class="leader" aria-hidden="true"></span>
          <span class="lang">{language}</span>
        </div>
        {#if highlightedHtml}
          <div class="listing">
            <!-- eslint-disable-next-line svelte/no-at-html-tags -->
            {@html highlightedHtml}
          </div>
        {:else}
          <div class="listing">
            <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
            <pre tabindex="0"><code>{code}</code></pre>
          </div>
        {/if}
      </div>
    </Figure>
  </div>
{/if}

<style>
  @layer components {
    .sheet {
      background-color: var(--color-ink);
      color: var(--color-paper);
    }

    .head {
      display: flex;
      align-items: baseline;
      gap: 0.75rem;
      padding: 0.85rem clamp(1rem, 2.5vw, 1.5rem) 0.7rem;
      border-block-end: var(--rule-hair) solid color-mix(in oklch, var(--color-paper) 22%, transparent);
      font-size: var(--text-xs);
      line-height: 1.3;
    }

    .name {
      font-family: var(--font-mono);
      font-weight: 600;
      overflow-wrap: anywhere;
    }

    .leader {
      flex: 1 1 1rem;
      border-block-end: var(--rule-hair) dotted color-mix(in oklch, var(--color-paper) 40%, transparent);
    }

    .lang {
      font-family: var(--font-body);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
    }

    /* The highlighter sets an inline background; the plate is always ink. */
    .listing :global(pre) {
      margin: 0;
      padding-block: 1rem;
      overflow-x: auto;
      background-color: transparent !important;
      color: var(--color-paper) !important;
      font-family: var(--font-mono);
      tab-size: 2;
    }

    .listing :global(code) {
      counter-reset: step;
      counter-increment: step calc(var(--start, 1) - 1);
      display: flex;
      flex-flow: column wrap;
      min-inline-size: 100%;
      font-family: var(--font-mono);
      font-size: 0.875rem;
      line-height: 1.65;

      @media (width >= 64rem) {
        font-size: 0.9375rem;
      }
    }

    /* Plain (unhighlighted) fallback keeps a readable left padding. */
    .listing :global(pre > code:not(:has(.line))) {
      padding-inline: clamp(1rem, 2.5vw, 1.5rem);
    }

    .listing :global(code .line) {
      padding-inline-end: 1.5rem;
    }

    .listing :global(code .line::before) {
      content: counter(step, decimal-leading-zero);
      counter-increment: step;
      display: inline-block;
      inline-size: 3rem;
      margin-inline-end: 1rem;
      padding-inline-end: 0.75rem;
      text-align: end;
      font-variant-numeric: tabular-nums;
      color: color-mix(in oklch, var(--color-paper) 38%, transparent);
      border-inline-end: var(--rule-hair) solid color-mix(in oklch, var(--color-paper) 18%, transparent);

      @media (width >= 64rem) {
        inline-size: 4rem;
        margin-inline-end: 1.25rem;
      }
    }
  }
</style>
