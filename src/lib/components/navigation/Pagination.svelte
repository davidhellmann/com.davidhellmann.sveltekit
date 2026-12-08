<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { HeroiconsIcons } from "#lib/types/heroicons-icons.js";

  type PaginationTheme = "default" | "photos";
  type PaginationYPosition = "top" | "bottom" | "sticky";
  type PaginationXPosition = "center" | "start" | "end";

  /**
   * Pagination: "← Previous · 1 2 3 · Next →". Page numbers are set in the
   * brush display face; the current page is a black marker, hover draws one.
   */
  type PaginationProps = {
    compName?: string;
    className?: string;
    totalItems: number;
    totalPages: number;
    currentPage: number;
    /** @deprecated kept for backwards compatibility; the book style uses typographic arrows. */
    iconPrev?: HeroiconsIcons;
    /** @deprecated kept for backwards compatibility; the book style uses typographic arrows. */
    iconNext?: HeroiconsIcons;
    simple?: boolean;
    uri: string;
    theme?: PaginationTheme;
    yPosition?: PaginationYPosition;
    xPosition?: PaginationXPosition;
  };

  const {
    compName = "Pagination",
    className = "",
    totalPages,
    currentPage = 1,
    simple = false,
    uri,
    yPosition = "bottom",
    xPosition = "center",
    theme = "default"
  }: PaginationProps = $props();

  const getPageRange = (start: number, end: number): number[] =>
    Array.from({ length: Math.max(0, end - start + 1) }, (_, index) => start + index);

  const folio = (pageNumber: number) => String(pageNumber);
  // Page 1 lives at the canonical URI (`/blog`, not `/blog/1`, which only redirects).
  const pageHref = (pageNumber: number) => (pageNumber <= 1 ? uri : `${uri}/${pageNumber}`);

  const allPages = $derived(getPageRange(1, totalPages));
  const visiblePages = $derived(getPageRange(Math.max(1, currentPage - 2), Math.min(totalPages, currentPage + 2)));
  const ofTotal = $derived(`\u00a0/\u00a0${folio(totalPages)}`);
  const firstVisible = $derived(visiblePages[0] ?? 1);
  const lastVisible = $derived(visiblePages[visiblePages.length - 1] ?? totalPages);
</script>

{#snippet pageItem(pageNumber: number, desktopOnly: boolean)}
  <li class="item" data-desktop-only={desktopOnly ? "" : undefined}>
    {#if pageNumber === currentPage}
      <span class="folio" aria-current="page"><span class="sr-only">Page&nbsp;</span>{folio(pageNumber)}</span>
    {:else}
      <a class="folio" href={pageHref(pageNumber)}><span class="sr-only">Page&nbsp;</span>{folio(pageNumber)}</a>
    {/if}
  </li>
{/snippet}

<nav
  aria-label="Pagination"
  class={cx("pagination", className)}
  data-comp={compName}
  data-variant={theme}
  data-y-position={yPosition}
  data-x-position={xPosition}
>
  {#if currentPage > 1}
    <a class="step" data-dir="prev" rel="prev" href={pageHref(currentPage - 1)}>
      <span class="arrow" aria-hidden="true">←</span>
      <span>Previous<span class="sr-only">&nbsp;page</span></span>
    </a>
  {:else}
    <span class="step" data-dir="prev" data-disabled="" aria-hidden="true"></span>
  {/if}

  <ol class="folios" role="list">
    {#if simple}
      <li class="item">
        <span class="folio" aria-current="page" data-simple="">
          <span class="sr-only">Page&nbsp;</span>{folio(currentPage)}<span class="of">{ofTotal}</span>
        </span>
      </li>
    {:else if totalPages <= 6}
      {#each allPages as pageNumber (pageNumber)}
        {@render pageItem(pageNumber, false)}
      {/each}
    {:else}
      {#if firstVisible !== 1}
        {@render pageItem(1, true)}
        {#if firstVisible > 2}
          <li class="item" data-desktop-only="" aria-hidden="true"><span class="spacer">…</span></li>
        {/if}
      {/if}

      {#each visiblePages as pageNumber (pageNumber)}
        {#if pageNumber === currentPage}
          <li class="item">
            <span class="folio" aria-current="page">
              <span class="sr-only">Page&nbsp;</span>{folio(pageNumber)}<span class="of" data-mobile-only="">
                {ofTotal}
              </span>
            </span>
          </li>
        {:else}
          {@render pageItem(pageNumber, true)}
        {/if}
      {/each}

      {#if lastVisible < totalPages}
        {#if lastVisible < totalPages - 1}
          <li class="item" data-desktop-only="" aria-hidden="true"><span class="spacer">…</span></li>
        {/if}
        {@render pageItem(totalPages, true)}
      {/if}
    {/if}
  </ol>

  {#if currentPage < totalPages}
    <a class="step" data-dir="next" rel="next" href={pageHref(currentPage + 1)}>
      <span>Next<span class="sr-only">&nbsp;page</span></span>
      <span class="arrow" aria-hidden="true">→</span>
    </a>
  {:else}
    <span class="step" data-dir="next" data-disabled="" aria-hidden="true"></span>
  {/if}
</nav>

<style>
  @layer components {
    .pagination {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
      align-items: center;
      gap: 1rem;
      padding-block: 0.75rem;
      font-family: var(--font-body);
      font-size: var(--text-sm);
      line-height: 1;
      color: inherit;

      &[data-y-position="top"] {
        margin-block-end: clamp(2.5rem, 6vw, 5rem);
      }

      &[data-y-position="bottom"] {
        margin-block-start: clamp(2.5rem, 6vw, 5rem);
      }

      &[data-y-position="sticky"] {
        position: sticky;
        inset-block-end: calc(var(--obi-offset, 0px) + 0.75rem);
        z-index: 20;
        background-color: var(--color-paper);
      }
    }

    .step {
      display: inline-flex;
      align-items: baseline;
      gap: 0.5em;
      font-weight: 700;
      letter-spacing: var(--tracking-wider);
      text-transform: uppercase;
      font-size: var(--text-xs);
      color: inherit;
      text-decoration: none;
      white-space: nowrap;

      &[data-dir="prev"] {
        justify-self: start;
      }

      &[data-dir="next"] {
        justify-self: end;
      }
    }

    .step {
      font-size: var(--text-sm);
      font-weight: 800;
    }

    .arrow {
      font-size: 1.25em;
      transition: translate var(--default-transition-duration) var(--default-transition-timing-function);
    }

    a.step[data-dir="prev"]:hover .arrow {
      translate: -0.2em 0;
    }

    a.step[data-dir="next"]:hover .arrow {
      translate: 0.2em 0;
    }

    .folios {
      display: flex;
      align-items: baseline;
      gap: 0.25rem;
      margin: 0;
      padding: 0;
    }

    .item {
      list-style: none;

      &[data-desktop-only] {
        display: none;

        @media (width >= 40rem) {
          display: block;
        }
      }
    }

    .folio {
      position: relative;
      display: inline-flex;
      align-items: baseline;
      justify-content: center;
      min-inline-size: 1.5em;
      padding: 0.12em 0.3em 0.08em;
      font-family: var(--font-display);
      font-size: var(--text-2xl);
      font-weight: 900;
      line-height: 1;
      font-variant-numeric: tabular-nums;
      color: inherit;
      text-decoration: none;
    }

    /* Marker: white + difference inverts what it covers (see DiaryEntry). */
    .folio::after {
      content: "";
      position: absolute;
      inset: 0;
      background-color: #fff;
      mix-blend-mode: difference;
      rotate: -2deg;
      clip-path: polygon(0 8%, 0 8%, 2% 94%, 2% 94%);
      pointer-events: none;
    }

    a.folio:is(:hover, :focus-visible)::after,
    .folio[aria-current="page"]::after {
      clip-path: polygon(0 8%, 100% 0, 98% 100%, 2% 94%);
    }

    @media (prefers-reduced-motion: no-preference) {
      .folio::after {
        transition: clip-path 240ms var(--ease-out);
      }
    }

    .folio[data-simple]::after {
      content: none;
    }

    .of {
      font-family: var(--font-body);
      font-size: var(--text-sm);
      font-weight: 600;
      white-space: nowrap;

      &[data-mobile-only] {
        @media (width >= 40rem) {
          display: none;
        }
      }
    }

    .spacer {
      display: inline-block;
      padding-inline: 0.25em;
    }

    .pagination[data-x-position="start"] .folios {
      justify-self: start;
    }

    .pagination[data-x-position="end"] .folios {
      justify-self: end;
    }

    @media (width < 30rem) {
      .step > span:not(.arrow) {
        position: absolute;
        inline-size: 1px;
        block-size: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .arrow {
        transition: none;
      }
    }
  }
</style>
