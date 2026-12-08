<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { HTMLAttributes } from "svelte/elements";

  /**
   * CMS rich text, set like a book page: Figtree body with a steady vertical
   * rhythm, heavy small-caps subheads over a thin rule, Kalam blockquotes,
   * ink links. Colors follow currentColor so it also reads on ink pages.
   */
  type RichTextProps = {
    compName?: string;
    className?: string;
    html?: string;
  } & HTMLAttributes<HTMLDivElement>;

  const { compName = "RichText", className, html, ...rest }: RichTextProps = $props();
</script>

{#if html}
  <div data-comp={compName} class={cx("richtext", className)} {...rest}>
    <!-- eslint-disable-next-line svelte/no-at-html-tags -->
    {@html html}
  </div>
{/if}

<style>
  @layer components {
    .richtext {
      --flow: 1em;
      --flow-heading: 2.1em;

      font-family: var(--font-body);
      overflow-wrap: break-word;
      hanging-punctuation: first allow-end;
    }

    /* Vertical rhythm */
    .richtext > :global(* + *) {
      margin-block-start: var(--flow);
    }

    .richtext > :global(:is(h2, h3, h4, h5, h6):not(:first-child)) {
      margin-block-start: var(--flow-heading);
    }

    .richtext > :global(:is(h2, h3, h4, h5, h6) + *) {
      margin-block-start: 0.65em;
    }

    .richtext :global(p) {
      text-wrap: pretty;
    }

    /* Subheads: heavy Figtree. h2 reads like a running section line in the book. */
    .richtext :global(:is(h2, h3, h4, h5, h6)) {
      font-family: var(--font-body);
      color: inherit;
      text-wrap: balance;
    }

    .richtext :global(h2) {
      font-size: var(--text-base);
      font-weight: 850;
      line-height: 1.2;
      letter-spacing: 0.045em;
      text-transform: uppercase;
      padding-block-end: 0.45em;
      border-block-end: var(--rule-thin) solid currentColor;
    }

    .richtext :global(h3) {
      font-size: var(--text-base);
      font-weight: 800;
      line-height: 1.25;
      letter-spacing: -0.01em;
    }

    .richtext :global(:is(h4, h5, h6)) {
      font-size: var(--text-sm);
      font-weight: 700;
      line-height: 1.3;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
    }

    .richtext :global(:is(strong, b)) {
      font-weight: 700;
    }

    /* Lists */
    .richtext :global(:is(ul, ol)) {
      padding-inline-start: 1.6em;
    }

    .richtext :global(ul) {
      list-style: square outside;
    }

    .richtext :global(ol) {
      list-style: decimal-leading-zero outside;
      padding-inline-start: 2.1em;
    }

    .richtext :global(li) {
      padding-inline-start: 0.35em;
    }

    .richtext :global(li + li),
    .richtext :global(li > :is(ul, ol)) {
      margin-block-start: 0.4em;
    }

    .richtext :global(li::marker) {
      color: currentColor;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }

    /* Links: ink with a printed underline */
    .richtext :global(a) {
      color: inherit;
      text-decoration-line: underline;
      text-decoration-thickness: var(--rule-hair);
      text-underline-offset: 0.2em;
      overflow-wrap: anywhere;

      &:hover,
      &:focus-visible {
        text-decoration-thickness: 2px;
      }
    }

    /* Handwritten quotation */
    .richtext :global(blockquote) {
      padding-inline-start: 1em;
      border-inline-start: var(--rule-thick) solid currentColor;
      font-family: var(--font-hand);
      font-size: var(--text-lg);
      line-height: 1.35;
    }

    .richtext :global(blockquote > * + *) {
      margin-block-start: 0.6em;
    }

    /* Inline code, keys and highlights */
    .richtext :global(:not(pre) > code) {
      font-family: var(--font-mono);
      font-size: 0.84em;
      padding: 0.08em 0.32em;
      border: var(--rule-hair) solid color-mix(in oklch, currentColor 35%, transparent);
      overflow-wrap: anywhere;
    }

    .richtext :global(pre) {
      overflow-x: auto;
      padding: 1.25em 1.5em;
      background-color: var(--color-ink);
      color: var(--color-paper);
      font-family: var(--font-mono);
      font-size: var(--text-sm);
      line-height: 1.6;
    }

    .richtext :global(kbd) {
      display: inline-block;
      margin-inline: 0.1em;
      padding: 0.1em 0.45em;
      font-family: var(--font-mono);
      font-size: 0.78em;
      line-height: 1.3;
      border: var(--rule-hair) solid currentColor;
      border-block-end-width: 2px;
    }

    /* Highlighter pen, not a chip. */
    .richtext :global(mark) {
      color: inherit;
      background-color: transparent;
      text-decoration-line: underline;
      text-decoration-color: var(--color-butter);
      text-decoration-thickness: 0.45em;
      text-underline-offset: -0.25em;
      text-decoration-skip-ink: none;
    }

    .richtext :global(mark.red) {
      text-decoration-color: var(--color-sand);
    }

    .richtext :global(hr) {
      block-size: var(--rule-hair);
      border: 0;
      background-color: currentColor;
      opacity: 0.35;
      margin-block: 2.2em;
    }

    /* Media inside rich text */
    .richtext :global(:is(img, video, iframe)) {
      max-inline-size: 100%;
      block-size: auto;
    }

    .richtext :global(figcaption) {
      margin-block-start: 0.6em;
      font-family: var(--font-hand);
      font-size: var(--text-sm);
      line-height: 1.4;
    }

    /* Tables: hairline rows, small-caps header */
    .richtext :global(table) {
      inline-size: 100%;
      border-collapse: collapse;
      font-size: var(--text-sm);
      font-variant-numeric: tabular-nums;
    }

    .richtext :global(:is(th, td)) {
      padding: 0.6em 0.75em 0.6em 0;
      text-align: start;
      vertical-align: top;
      border-block-end: var(--rule-hair) solid color-mix(in oklch, currentColor 30%, transparent);
    }

    .richtext :global(th) {
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
      border-block-end-color: currentColor;
    }
  }
</style>
