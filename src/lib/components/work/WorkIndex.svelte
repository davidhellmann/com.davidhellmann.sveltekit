<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { WorkEntry } from "#lib/types/content.js";
  import TocEntry from "#lib/components/diary/TocEntry.svelte";
  import { jp } from "#lib/data/japanese.js";
  import { getWorkYear } from "#lib/components/work/work-recipe.js";

  /** Recipe index: every project with a leader line to its year, numbered like the plates. */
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
      counter-reset: plate;
      margin: 0;
      padding: 0;
      columns: 2 17rem;
      column-gap: var(--col-gap);
    }
  }

  @layer utilities {
    .index-list > :global(.index-entry) {
      counter-increment: plate;
      break-inside: avoid;
      padding-block: 0.45rem;
      border-block-end: var(--rule-hair) solid var(--color-pencil);
    }

    .index-list > :global(.index-entry .row) {
      gap: 0.5em;
    }

    /* Plate number in front of each title; hidden from AT where alt text is supported. */
    .index-list > :global(.index-entry .row)::before {
      content: counter(plate, decimal-leading-zero);
      content: counter(plate, decimal-leading-zero) / "";
      flex: none;
      min-inline-size: 1.75em;
      font-size: var(--text-xs);
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      color: var(--color-ink-soft);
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
