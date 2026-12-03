<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import IconSprite from "#lib/components/media/IconSprite.svelte";
  import type { HeroiconsIcons } from "#lib/types/heroicons-icons.js";

  type PaginationTheme = "default" | "photos";
  type PaginationYPosition = "top" | "bottom" | "sticky";
  type PaginationXPosition = "center" | "start" | "end";

  type PaginationProps = {
    compName?: string;
    className?: string;
    totalItems: number;
    totalPages: number;
    currentPage: number;
    iconPrev?: HeroiconsIcons;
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
    iconPrev = "arrow-left-outline",
    iconNext = "arrow-right-outline",
    simple = false,
    uri,
    yPosition = "bottom",
    xPosition = "center",
    theme = "default"
  }: PaginationProps = $props();

  const getPageRange = (start: number, end: number): number[] => {
    return Array.from({ length: end - start + 1 }, (_, index) => start + index);
  };

  const pageHref = (pageNumber: number) => `${uri}/${pageNumber}`;
  const allPages = $derived(getPageRange(1, totalPages));
  const visiblePages = $derived(getPageRange(Math.max(1, currentPage - 2), Math.min(totalPages, currentPage + 2)));
</script>

<nav
  aria-label="Pagination"
  class={cx("pagination", className)}
  data-comp={compName}
  data-theme={theme}
  data-y-position={yPosition}
  data-x-position={xPosition}
>
  <ul class="pagination-list">
    {#if currentPage > 1}
      <li class="pagination-item">
        <a class="pagination-link" aria-label="Previous page" href={pageHref(currentPage - 1)}>
          <IconSprite icon={iconPrev} />
        </a>
      </li>
    {/if}

    {#if simple}
      <li class="pagination-item">
        <span class="pagination-current" aria-current="page" data-simple="">{currentPage} / {totalPages}</span>
      </li>
    {:else if totalPages <= 6}
      {#each allPages as pageNumber (pageNumber)}
        <li class="pagination-item">
          {#if pageNumber === currentPage}
            <span class="pagination-current" aria-current="page">{pageNumber}</span>
          {:else}
            <a class="pagination-link" href={pageHref(pageNumber)}>{pageNumber}</a>
          {/if}
        </li>
      {/each}
    {:else}
      {#if visiblePages[0] !== 1}
        <li class="pagination-item desktop-only">
          <a class="pagination-link" href={uri}>1</a>
        </li>
        {#if visiblePages[0] > 2}
          <li class="pagination-item desktop-only">
            <span class="pagination-spacer">…</span>
          </li>
        {/if}
      {/if}

      {#each visiblePages as pageNumber (pageNumber)}
        <li class="pagination-item desktop-only">
          {#if pageNumber === currentPage}
            <span class="pagination-current" aria-current="page">{pageNumber}</span>
          {:else}
            <a class="pagination-link" href={pageHref(pageNumber)}>{pageNumber}</a>
          {/if}
        </li>
      {/each}

      <li class="pagination-item mobile-only">
        <span class="pagination-current" aria-current="page" data-mobile="">{currentPage} / {totalPages}</span>
      </li>

      {#if visiblePages[visiblePages.length - 1] < totalPages - 2}
        <li class="pagination-item desktop-only">
          <span class="pagination-spacer">…</span>
        </li>
        <li class="pagination-item desktop-only">
          <a class="pagination-link" href={pageHref(totalPages)}>{totalPages}</a>
        </li>
      {/if}
    {/if}

    {#if currentPage < totalPages}
      <li class="pagination-item">
        <a class="pagination-link" aria-label="Next page" href={pageHref(currentPage + 1)}>
          <IconSprite icon={iconNext} />
        </a>
      </li>
    {/if}
  </ul>
</nav>

<style>
  @layer components {
    .pagination {
      display: flex;
      justify-content: center;
      font-size: var(--text-sm);
      line-height: var(--text-sm--line-height);

      &[data-y-position="top"] {
        margin-block-end: calc(var(--spacing) * 24);
      }

      &[data-y-position="bottom"] {
        margin-block-start: calc(var(--spacing) * 24);
      }

      &[data-x-position="center"] {
        justify-content: center;
      }

      &[data-x-position="start"] {
        justify-content: flex-start;
      }

      &[data-x-position="end"] {
        justify-content: flex-end;
      }
    }

    .pagination-list {
      display: flex;
      border-radius: var(--radius-md);
    }

    .pagination-link {
      display: flex;
      block-size: 100%;
      align-items: center;
      transition: all var(--default-transition-duration) var(--default-transition-timing-function);
    }

    .pagination-spacer,
    .pagination-current {
      display: flex;
    }

    .pagination[data-theme="default"] {
      .pagination-list {
        background-color: var(--color-neutral-100);
        box-shadow: var(--shadow-xs);
      }

      .pagination-item:not(:last-child) {
        border-inline-end: 1px solid var(--color-neutral-200);
      }

      .pagination-link {
        padding-inline: calc(var(--spacing) * 4);
        padding-block: calc(var(--spacing) * 3) calc(var(--spacing) * 2);

        &:hover {
          background-color: var(--color-neutral-50);
        }
      }

      .pagination-spacer {
        padding-inline: calc(var(--spacing) * 4);
        padding-block: calc(var(--spacing) * 3) calc(var(--spacing) * 2);
        color: var(--color-neutral-400);
      }

      .pagination-current {
        position: relative;
        padding-inline: calc(var(--spacing) * 4);
        padding-block: calc(var(--spacing) * 3) calc(var(--spacing) * 2);

        &:not([data-simple])::after {
          content: "";
          position: absolute;
          inline-size: calc(var(--spacing) * 2);
          block-size: calc(var(--spacing) * 2);
          background-color: var(--color-accent-purple-400);
          border-radius: var(--radius-full);
          inset-block-end: 0;
          inset-inline-start: 50%;
          translate: -50% calc(var(--spacing) * 4);
        }

        &[data-simple],
        &[data-mobile] {
          border-color: transparent;
        }
      }
    }

    .pagination[data-theme="photos"] {
      .pagination-list {
        background-color: var(--color-white);
        gap: var(--spacing);
      }

      .pagination-link {
        border-radius: var(--radius-full);
        inline-size: calc(var(--spacing) * 10);
        block-size: calc(var(--spacing) * 10);
        justify-content: center;

        &:hover {
          background-color: var(--color-neutral-100);
        }
      }

      .pagination-spacer {
        color: var(--color-neutral-400);
        border-block-end-width: 0;
        border-radius: var(--radius-full);
      }

      .pagination-current {
        background-color: red;
        color: var(--color-white);
        border-radius: var(--radius-full);
        inline-size: calc(var(--spacing) * 10);
        block-size: calc(var(--spacing) * 10);
        justify-content: center;
        align-items: center;
      }
    }

    .desktop-only {
      display: none;

      @media (width >= 40rem) {
        display: block;
      }
    }

    .mobile-only {
      @media (width >= 40rem) {
        display: none;
      }
    }
  }
</style>
