<script lang="ts">
  import type { BlogEntry } from "#lib/types/content.js";
  import { cx } from "#lib/utils/classNames.js";
  import Pagination from "#lib/components/navigation/Pagination.svelte";
  import DiaryEntry from "#lib/components/blog/DiaryEntry.svelte";
  import { groupByYear, toFolio, UNDATED } from "#lib/components/blog/diary.js";
  import { useWaypoint } from "#lib/actions/action.waypoint.js";
  import { jp } from "#lib/data/japanese.js";

  /**
   * The diary index: entries as a table of contents, grouped by year with big
   * year numerals in the margin (sticky on wide screens).
   */
  type StackBlogProps = {
    compName?: string;
    className?: string;
    entries: BlogEntry[];
    showPagination?: boolean;
    paginationUri?: string;
    totalItems?: number;
    totalPages?: number;
    page?: number;
    /** Show the plain-text description under each title. */
    showExcerpt?: boolean;
  };

  let {
    compName = "StackBlog",
    className,
    entries,
    showPagination = true,
    paginationUri = "/blog",
    totalItems,
    totalPages,
    page,
    showExcerpt = true
  }: StackBlogProps = $props();

  const renderable = $derived(
    (entries ?? []).filter(
      (entry): entry is BlogEntry & { url: string; title: string } =>
        entry?.__typename === "page_blogSingle_Entry" && Boolean(entry.title && entry.url)
    )
  );

  const groups = $derived(groupByYear(renderable));
  const entriesLabel = (count: number) => `${count} ${count === 1 ? "entry" : "entries"}`;
</script>

{#if renderable.length > 0}
  <div class={cx("stack-blog", className)} data-comp={compName}>
    {#key page}
      {#each groups as group (group.year)}
        {@const headingId = `diary-year-${group.year.toLowerCase()}`}
        <section class="year-group" aria-labelledby={headingId} use:useWaypoint data-waypoint>
          <header class="year-head">
            <h2 class="year" id={headingId}>{group.year}</h2>
            <p class="year-meta">
              {#if group.year !== UNDATED}<span class="year-jp" lang="ja" aria-hidden="true">{jp.year}</span>{/if}
              <span class="year-count">
                <span aria-hidden="true">{toFolio(group.entries.length)}</span>
                <span class="sr-only">{entriesLabel(group.entries.length)}</span>
                <span aria-hidden="true">{group.entries.length === 1 ? "entry" : "entries"}</span>
              </span>
            </p>
          </header>
          <ol class="entries" role="list">
            {#each group.entries as entry (entry.id)}
              <DiaryEntry
                className="is-fadeInUp"
                href={entry.url}
                title={entry.title}
                postDate={entry.postDate}
                category={entry.category?.[0]?.title}
                excerpt={showExcerpt ? entry.descriptionPlain : undefined}
                data-waypoint-target
              />
            {/each}
          </ol>
        </section>
      {/each}
    {/key}

    {#if showPagination && totalItems && totalPages && totalPages > 1 && page}
      <Pagination {totalItems} {totalPages} currentPage={page} uri={paginationUri} />
    {/if}
  </div>
{:else}
  <p class={cx("stack-blog-empty", className)} data-comp={compName}>No entries in this chapter yet.</p>
{/if}

<style>
  @layer components {
    .stack-blog {
      display: grid;
      row-gap: clamp(3rem, 7vw, 6.5rem);
    }

    .year-group {
      display: grid;
      gap: 1.25rem var(--col-gap);
      grid-template-columns: minmax(0, 1fr);

      @media (width >= 64rem) {
        grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);
      }
    }

    .year-head {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 1rem;
      border-block-end: var(--rule-thick) solid currentColor;
      padding-block-end: 0.5rem;

      @media (width >= 64rem) {
        position: sticky;
        inset-block-start: 6rem;
        align-self: start;
        flex-direction: column;
        align-items: flex-start;
        border-block-end: 0;
        padding-block-end: 0;
      }
    }

    .year {
      font-family: var(--font-display);
      font-weight: 900;
      font-size: var(--text-6xl);
      line-height: 0.82;
      letter-spacing: -0.01em;
      text-transform: uppercase;
      font-variant-numeric: lining-nums;
      overflow-wrap: anywhere;
    }

    .year-meta {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
    }

    .year-jp {
      display: inline-grid;
      place-items: center;
      inline-size: 1.9em;
      block-size: 1.9em;
      background-color: var(--color-ink);
      color: var(--color-paper);
      font-size: 0.9rem;
      letter-spacing: 0;
      font-weight: 400;
    }

    .year-count {
      display: inline-flex;
      gap: 0.4em;
      font-variant-numeric: tabular-nums;
    }

    .entries {
      margin: 0;
      padding: 0;
      border-block-end: var(--rule-hair) solid var(--color-pencil);
    }

    .stack-blog-empty {
      font-family: var(--font-hand);
      font-size: var(--text-lg);
    }

    :global(:where([data-theme="dark"])) .year-jp {
      background-color: var(--color-paper);
      color: var(--color-ink);
    }
  }
</style>
