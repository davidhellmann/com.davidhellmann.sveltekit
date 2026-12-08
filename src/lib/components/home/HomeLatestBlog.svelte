<script lang="ts">
  import { toFolioDate } from "#lib/components/blog/diary.js";
  import { cx } from "#lib/utils/classNames.js";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import RunningHead from "#lib/components/diary/RunningHead.svelte";
  import TocEntry from "#lib/components/diary/TocEntry.svelte";
  import HandNote from "#lib/components/diary/HandNote.svelte";
  import { jp } from "#lib/data/japanese.js";
  import { pluralize } from "#lib/components/home/home-content.js";
  import type { BlogCardEntry } from "#lib/types/content.js";

  /** Latest diary entries as a table of contents: title ——— date. */
  type HomeLatestBlogProps = {
    compName?: string;
    className?: string;
    entries: BlogCardEntry[];
    total: number;
    folio: number;
  };

  const { compName = "HomeLatestBlog", className, entries, total, folio }: HomeLatestBlogProps = $props();

  const excerpt = (text?: string, max = 150) => {
    const clean = text?.replace(/\s+/g, " ").trim();
    if (!clean) return undefined;
    if (clean.length <= max) return clean;
    return `${clean.slice(0, clean.lastIndexOf(" ", max)).replace(/[,;:.]$/, "")}…`;
  };

  const shortDate = (value: unknown) => {
    const date = toFolioDate(value);
    return date ? `${date.day} ${date.monthName} ${date.year}` : undefined;
  };
</script>

{#if entries.length}
  <section
    class={cx("home-latest-blog fluid-grid", className)}
    data-comp={compName}
    aria-labelledby="home-latest-blog-title"
  >
    <RunningHead section="Blog" jp={jp.blog} {folio} verso className="spread-head span-content" />

    <div class="intro">
      <SectionTitle id="home-latest-blog-title" title="From the diary" jp={jp.blog} kicker="Latest entries" size="lg" />
      <HandNote className="blog-note" size="lg" arrow="right">freshly inked</HandNote>
      <a class="chapter-link" href="/blog">
        All {pluralize(total, "diary entry", "diary entries")} <span aria-hidden="true">→</span>
      </a>
    </div>

    <ol class="entries">
      {#each entries as entry (entry.id)}
        <TocEntry
          className="blog-entry"
          href={entry.url}
          title={entry.title ?? ""}
          folio={shortDate(entry.postDate)}
          folioLabel={toFolioDate(entry.postDate) ? `Published ${toFolioDate(entry.postDate)?.long}` : undefined}
          description={excerpt(entry.descriptionPlain)}
        >
          {#if entry.category?.[0]?.title}
            <p class="entry-category">Filed under {entry.category[0].title}</p>
          {/if}
        </TocEntry>
      {/each}
    </ol>
  </section>
{/if}

<style>
  @layer components {
    .home-latest-blog {
      row-gap: clamp(2rem, 4vw, 3.5rem);
      padding-block: clamp(3rem, 7vw, 7rem);
      color: var(--color-ink);
    }

    .intro,
    .entries {
      grid-column: content;
      min-inline-size: 0;
    }

    .intro {
      display: grid;
      gap: clamp(1.25rem, 2.5vw, 2rem);
      align-content: start;
    }

    .entries {
      display: grid;
      gap: 0;
      margin: 0;
      padding: 0;
      border-block-start: var(--rule-thin) solid currentColor;
    }

    .entry-category {
      margin-block-start: 0.5rem;
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
    }

    .chapter-link {
      justify-self: start;
      display: inline-flex;
      gap: 0.5em;
      font-size: var(--text-sm);
      font-weight: 800;
      letter-spacing: var(--tracking-wider);
      text-transform: uppercase;
      color: inherit;
      text-decoration: none;
      padding-block-end: 0.2em;
      border-block-end: var(--rule-thin) solid currentColor;

      &:hover {
        border-block-end-width: 3px;
      }
    }

    @media (width >= 64rem) {
      .intro {
        grid-column: col-1 / span 4;
        position: sticky;
        inset-block-start: 6rem;
        align-self: start;
      }

      .entries {
        grid-column: col-6 / span 7;
      }
    }
  }

  @layer utilities {
    .home-latest-blog :global(.spread-head) {
      padding-block-end: 0.85rem;
      border-block-end: var(--rule-hair) solid currentColor;
    }

    .home-latest-blog :global(.blog-entry) {
      padding-block: clamp(1.1rem, 2vw, 1.6rem);
      border-block-end: var(--rule-hair) solid var(--color-pencil);
    }

    .home-latest-blog :global(.blog-entry .title) {
      font-size: var(--text-lg);
      text-wrap: balance;
    }

    .home-latest-blog :global(.blog-entry .folio) {
      flex: none;
      font-size: var(--text-xs);
      font-weight: 600;
      letter-spacing: var(--tracking-wider);
    }

    .home-latest-blog :global(.blog-note) {
      display: none;

      @media (width >= 64rem) {
        display: inline-flex;
        justify-self: end;
      }
    }
  }
</style>
