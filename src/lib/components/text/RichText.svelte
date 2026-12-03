<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { HTMLAttributes } from "svelte/elements";

  type RichTextProps = {
    compName?: string;
    className?: string;
    html?: string;
  } & HTMLAttributes<HTMLDivElement>;

  const { compName = "RichText", className, html, ...rest }: RichTextProps = $props();
</script>

{#if html}
  <div data-comp={compName} class={cx("richtext stack-4", className)} {...rest}>
    <!-- eslint-disable-next-line svelte/no-at-html-tags -->
    {@html html}
  </div>
{/if}

<style>
  @layer components {
    .richtext :global(:is(h2, h3, h4, h5, h6)) {
      font-weight: var(--font-weight-extrabold);
      padding-block-start: 2cap;
      line-height: var(--leading-tight);
    }

    .richtext :global(h2) {
      font-size: var(--text-3xl);
    }

    .richtext :global(h3) {
      font-size: var(--text-xl);
    }

    .richtext :global(h4) {
      font-size: var(--text-xl);
    }

    .richtext :global(h5) {
      font-size: var(--text-lg);
    }

    .richtext :global(h6) {
      font-size: var(--text-base);
    }

    .richtext :global(ul) {
      list-style-type: disc;
      list-style-position: inside;

      & :global(li) {
        padding-inline-start: calc(var(--spacing) * 8);
      }

      & :global(li::marker) {
        color: var(--color-neon-orange);
      }
    }

    .richtext :global(ol) {
      counter-reset: item;
      list-style-position: inside;

      & :global(li) {
        padding-inline-start: calc(var(--spacing) * 8);
      }

      & :global(li::before) {
        color: var(--color-neon-orange);
        padding-inline-end: calc(var(--spacing) * 4);
        content: counters(item, ".") ".";
        counter-increment: item;
      }
    }

    .richtext :global(mark) {
      padding: calc(var(--spacing) * 0.5) calc(var(--spacing) * 1.5);

      &.green {
        background-color: #bdf8b5;
        color: #0f8c00;
      }

      &.yellow {
        background-color: #f8f2b5;
        color: #796c00;
      }

      &.red {
        background-color: #fdc5c5;
        color: #8c0000;
      }
    }

    .richtext :global(kbd) {
      padding: 0.25em 0.5em;
      margin: 0 calc(var(--spacing) * 0.5);
      font-size: 0.7em;
      border-radius: var(--radius-sm);

      &.light {
        background-color: var(--color-neutral-200);
        color: var(--color-neutral-500);
        border: 1px solid var(--color-neutral-400);
        box-shadow:
          0 1px 0 var(--color-neutral-300),
          inset 0 1px 0 var(--color-neutral-50);
      }

      &.dark {
        background-color: var(--color-neutral-800);
        color: var(--color-neutral-400);
        border: 1px solid var(--color-neutral-900);
        box-shadow:
          0 1px 0 var(--color-neutral-300),
          inset 0 1px 0 var(--color-neutral-500);
      }
    }

    .richtext :global(a) {
      transition: all var(--default-transition-duration) var(--default-transition-timing-function);
      text-decoration: underline wavy var(--color-neon-orange);
      text-underline-offset: 4px;
      color: var(--color-accent-purple-700);
      word-break: break-all;
      display: inline-block;
      position: relative;

      &:hover {
        text-underline-offset: 2px;
      }
    }

    :global(:where([data-theme="dark"], [data-theme="dark"] *)) .richtext :global(a) {
      color: var(--color-neutral-50);
      text-decoration-color: var(--color-accent-purple-400);
    }

    .richtext :global(code) {
      border: 1px solid var(--color-neutral-300);
      background-color: var(--color-neutral-50);
      color: var(--color-neutral-500);
      padding: calc(var(--spacing) * 1.5) calc(var(--spacing) * 2) calc(var(--spacing) * 1) calc(var(--spacing) * 2);
      border-radius: var(--radius-lg);
      font-size: var(--text-sm);
    }
  }
</style>
