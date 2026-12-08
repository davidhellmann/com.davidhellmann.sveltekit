<script lang="ts">
  import type { Snippet } from "svelte";
  import { cx } from "#lib/utils/classNames.js";

  /**
   * Table-of-contents row: Title ———————— folio, with an optional description.
   * Without a folio there is no leader line either.
   * Use inside a list (`<ol>`/`<ul>`); the component renders the `<li>`.
   */
  type TocEntryProps = {
    compName?: string;
    className?: string;
    href?: string;
    title: string;
    folio?: string | number;
    /** Accessible description of the folio, e.g. "12 projects". */
    folioLabel?: string;
    description?: string;
    children?: Snippet;
    headingTag?: "h2" | "h3" | "h4" | "span";
    /** Black marker behind the title instead of the difference blend (for tinted paper like butter). */
    solidMarker?: boolean;
  };

  const {
    compName = "TocEntry",
    className,
    href,
    title,
    folio,
    folioLabel,
    description,
    children,
    headingTag = "h3",
    solidMarker = false
  }: TocEntryProps = $props();
</script>

<li class={cx("toc-entry", className)} data-comp={compName}>
  <svelte:element this={href ? "a" : "div"} class="row" {href}>
    <svelte:element this={headingTag} class="title">
      <span class="marker" data-solid={solidMarker ? "" : undefined}>{title}</span>
    </svelte:element>
    {#if folio !== undefined}
      <span class="leader" aria-hidden="true"></span>
      {#if folioLabel}
        <span class="folio" aria-hidden="true">{folio}</span><span class="sr-only">{folioLabel}</span>
      {:else}
        <span class="folio">{folio}</span>
      {/if}
    {/if}
  </svelte:element>
  {#if description}
    <p class="description">{description}</p>
  {/if}
  {@render children?.()}
</li>

<style>
  @layer components {
    .toc-entry {
      list-style: none;
    }

    .row {
      display: flex;
      align-items: baseline;
      gap: 0.6em;
      color: inherit;
      text-decoration: none;
    }

    .title {
      font-family: var(--font-body);
      font-size: var(--text-lg);
      font-weight: 800;
      line-height: 1.15;
      letter-spacing: -0.01em;
      margin: 0;
      min-inline-size: 0;
      overflow-wrap: break-word;
    }

    .leader {
      flex: 1 1 2rem;
      min-inline-size: 2rem;
      block-size: 3px;
      background: linear-gradient(var(--color-graphite) 0 0) 0 100% / 100% 1px no-repeat;
      translate: 0 calc(-0.3em + 1px);
      transition: background-size var(--default-transition-duration) var(--default-transition-timing-function);
    }

    .folio {
      font-size: var(--text-sm);
      font-weight: 500;
      font-variant-numeric: tabular-nums;
    }

    .description {
      margin-block-start: 0.6em;
      font-size: var(--text-sm);
      line-height: var(--leading-relaxed);
      max-inline-size: var(--measure);
      color: var(--color-ink-soft);
    }
  }
</style>
