<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { WorkEntry } from "#lib/types/content.js";
  import TocEntry from "#lib/components/diary/TocEntry.svelte";
  import { jp } from "#lib/data/japanese.js";
  import { getWorkYear } from "#lib/components/work/work-recipe.js";

  /** Recipe index: every project with a leader line to its year — one line per row, no numbers, no rules. */
  type WorkIndexProps = {
    compName?: string;
    className?: string;
    entries: WorkEntry[];
    title?: string;
  };

  const { compName = "WorkIndex", className, entries, title = "Recipe index" }: WorkIndexProps = $props();

  const items = $derived(entries.filter((entry) => entry?.title && entry?.url));
  const headingId = $derived(`${compName.toLowerCase()}-title`);
</script>

{#if items.length > 0}
  <nav class={cx("work-index", className)} data-comp={compName} aria-labelledby={headingId}>
    <header class="index-head">
      <h2 class="index-title" id={headingId}>{title}</h2>
      <span class="index-jp" lang="ja" aria-hidden="true">{jp.contents}</span>
    </header>
    <ol class="index-list">
      {#each items as entry (entry.id)}
        <TocEntry
          className="index-entry"
          href={entry.url}
          title={entry.title ?? ""}
          folio={getWorkYear(entry.postDate)}
          headingTag="span"
        />
      {/each}
    </ol>
  </nav>
{/if}

<style>
  @layer components {
    .work-index {
      display: grid;
      gap: 1.25rem;
    }

    .index-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 1rem;
      padding-block-end: 0.75rem;
      border-block-end: var(--rule-thin) solid var(--color-ink);
    }

    .index-title {
      margin: 0;
      font-family: var(--font-body);
      font-size: var(--text-xs);
      font-weight: 800;
      letter-spacing: 0.14em;
      text-transform: uppercase;
    }

    .index-jp {
      font-size: var(--text-sm);
      letter-spacing: 0.3em;
      margin-inline-end: -0.3em;
    }

    .index-list {
      margin: 0;
      padding: 0;
      columns: 2 17rem;
      column-gap: var(--col-gap);
    }
  }

  @layer utilities {
    .index-list > :global(.index-entry) {
      break-inside: avoid;
      padding-block: 0.6rem;
    }

    .index-list > :global(.index-entry .row) {
      gap: 0.5em;
    }

    .index-list > :global(.index-entry .title) {
      font-size: var(--text-base);
      line-height: 1.25;
      overflow-wrap: anywhere;
    }

    .index-list > :global(.index-entry .folio) {
      font-size: var(--text-xs);
      font-weight: 600;
    }
  }
</style>
