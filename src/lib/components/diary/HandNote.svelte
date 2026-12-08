<script lang="ts">
  import type { Snippet } from "svelte";
  import { cx } from "#lib/utils/classNames.js";

  /**
   * Handwritten aside (map labels, pull quotes, margin notes), with an optional
   * hand-drawn arrow pointing toward the thing it annotates.
   */
  type HandNoteProps = {
    compName?: string;
    className?: string;
    tag?: "p" | "span" | "div" | "blockquote" | "figcaption";
    size?: "sm" | "md" | "lg" | "xl";
    arrow?: "none" | "left" | "right" | "down" | "up";
    children: Snippet;
  };

  const {
    compName = "HandNote",
    className,
    tag = "p",
    size = "md",
    arrow = "none",
    children
  }: HandNoteProps = $props();
</script>

<svelte:element this={tag} class={cx("hand-note", className)} data-comp={compName} data-size={size} data-arrow={arrow}>
  {#if arrow === "left" || arrow === "up"}{@render arrowSvg()}{/if}
  <span class="text">{@render children()}</span>
  {#if arrow === "right" || arrow === "down"}{@render arrowSvg()}{/if}
</svelte:element>

{#snippet arrowSvg()}
  <svg class="arrow" viewBox="0 0 64 32" aria-hidden="true" focusable="false">
    <path
      d="M3 20c9-9 22-14 38-11 6 1 11 3 15 6"
      fill="none"
      stroke="currentColor"
      stroke-width="2.25"
      stroke-linecap="round"
    />
    <path
      d="M47 7l10 8-12 3"
      fill="none"
      stroke="currentColor"
      stroke-width="2.25"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
{/snippet}

<style>
  @layer components {
    .hand-note {
      display: inline-flex;
      align-items: center;
      gap: 0.4em;
      font-family: var(--font-hand);
      font-weight: 400;
      line-height: 1.35;
      letter-spacing: 0.01em;
      font-size: var(--text-base);
      hyphens: manual;

      &[data-size="sm"] {
        font-size: var(--text-sm);
      }

      &[data-size="lg"] {
        font-size: var(--text-xl);
        line-height: 1.3;
      }

      &[data-size="xl"] {
        font-size: var(--text-2xl);
        line-height: 1.2;
      }

      &:is([data-arrow="down"], [data-arrow="up"]) {
        flex-direction: column;
        align-items: flex-start;
      }
    }

    .arrow {
      inline-size: 2.6em;
      block-size: auto;
      flex: none;
    }

    [data-arrow="left"] .arrow {
      scale: -1 1;
    }

    [data-arrow="down"] .arrow {
      rotate: 70deg;
      margin-inline-start: 1em;
    }

    [data-arrow="up"] .arrow {
      rotate: -70deg;
      margin-inline-start: 1em;
    }
  }
</style>
