<script lang="ts">
  import { toFolioDate } from "#lib/components/blog/diary.js";
  import { cx } from "#lib/utils/classNames.js";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import TocEntry from "#lib/components/diary/TocEntry.svelte";
  import { jp } from "#lib/data/japanese.js";
  import { pluralize } from "#lib/components/home/home-content.js";
  import type { BlogCardEntry } from "#lib/types/content.js";

  /** Latest diary entries as a table of contents: title ——— date. */
  type HomeLatestBlogProps = {
    compName?: string;
    className?: string;
    entries: BlogCardEntry[];
    total: number;
  };

  const { compName = "HomeLatestBlog", className, entries, total }: HomeLatestBlogProps = $props();

  const excerpt = (text?: string, max = 150) => {
    const clean = text?.replace(/\s+/g, " ").trim();
    if (!clean) return undefined;
    if (clean.length <= max) return clean;
    return `${clean.slice(0, clean.lastIndexOf(" ", max)).replace(/[,;:.]$/, "")}…`;
  };
</script>

{#if entries.length}
  <section
    class={cx("home-latest-blog fluid-grid", className)}
    data-comp={compName}
    aria-labelledby="home-latest-blog-title"
  >
    <div class="intro">
      <SectionTitle
        watermark="section"
        id="home-latest-blog-title"
        title="From the diary"
        jp={jp.blog}
        kicker="Latest entries"
        size="lg"
      />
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
          description={excerpt(entry.descriptionPlain)}
        >
          {@const meta = [entry.category?.[0]?.title, toFolioDate(entry.postDate)?.long].filter(Boolean).join(" · ")}
          {#if meta}<p class="entry-meta">{meta}</p>{/if}
        </TocEntry>
      {/each}
    </ol>
  </section>
{/if}

<style>
  @layer components {
    .home-latest-blog {
      position: relative;
      isolation: isolate;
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
      grid-template-columns: minmax(0, 1fr);
      gap: clamp(1.75rem, 3vw, 2.5rem);
      margin: 0;
      padding: 0;
    }

    .entry-meta {
      margin-block-start: 0.4rem;
      font-size: var(--text-sm);
      font-weight: 600;
      color: var(--color-ink-soft);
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
      padding-block-end: calc(0.2em + 3px);
      background: linear-gradient(currentColor 0 0) 0 100% / 100% var(--rule-thin) no-repeat;
      transition: background-size var(--default-transition-duration) var(--default-transition-timing-function);

      &:is(:hover, :focus-visible) {
        background-size: 100% 3px;
      }
    }

    @media (width >= 64rem) {
      .intro {
        grid-column: col-1 / span 4;
        align-self: start;
      }

      .entries {
        grid-column: col-6 / span 7;
      }
    }
  }

  @layer utilities {
    .home-latest-blog :global(.blog-entry .title) {
      font-size: var(--text-2xl);
      font-weight: 800;
      text-wrap: balance;
    }
  }
</style>
