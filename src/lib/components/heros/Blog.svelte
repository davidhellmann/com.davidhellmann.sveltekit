<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import RichText from "#lib/components/text/RichText.svelte";
  import { cleanTitle, isShortTitle, toFolioDate } from "#lib/components/blog/diary.js";

  type LinkItem = { title?: string; url?: string } | undefined;

  /**
   * Article opener: back link, category and title start at the left edge of the
   * content, off-centre from the reading column below; the meta sits under it as a
   * quiet row without rules. Short titles are set in brush caps, long ones in heavy Figtree.
   */
  type HeroBlogProps = {
    compName?: string;
    className?: string;
    headline?: string;
    backButton?: {
      title?: string;
      url?: string;
    };
    category?: LinkItem[];
    topics?: LinkItem[];
    postDate?: unknown;
    updatedDate?: unknown;
    /** Standfirst (CMS description, HTML). */
    lede?: string;
    author?: string;
    readingMinutes?: number;
  };

  const {
    compName = "HeroBlog",
    className,
    headline,
    category,
    topics,
    backButton,
    postDate,
    updatedDate,
    lede,
    author,
    readingMinutes
  }: HeroBlogProps = $props();

  const title = $derived(cleanTitle(headline));
  const isShort = $derived(isShortTitle(title));
  const published = $derived(toFolioDate(postDate));
  const updated = $derived.by(() => {
    const value = toFolioDate(updatedDate);
    return value && value.iso !== published?.iso ? value : undefined;
  });
  const categories = $derived((category ?? []).filter((item) => item?.title));
  const topicList = $derived((topics ?? []).filter((item) => item?.title));
  const primaryCategory = $derived(categories[0]?.title);
</script>

{#snippet linkList(items: LinkItem[], prefix: string)}
  <ul class="inline-list" role="list">
    {#each items as item, i (item?.url ?? i)}
      <li>
        {#if item?.url}<a class="marker" href={item.url}>{prefix}{item.title}</a>{:else}{prefix}{item?.title}{/if}
      </li>
    {/each}
  </ul>
{/snippet}

{#if title}
  <header data-comp={compName} class={cx("hero-blog", className)}>
    <div class="spread">
      <div class="title-col">
        {#if backButton?.url && backButton?.title}
          <a class="back marker" href={backButton.url}><span aria-hidden="true">←</span> {backButton.title}</a>
        {/if}
        {#if primaryCategory}
          <p class="kicker">
            {#if categories[0]?.url}<a class="marker" href={categories[0].url}>
                {primaryCategory}
              </a>{:else}{primaryCategory}{/if}
          </p>
        {/if}
        <h1 class="title" data-style={isShort ? "brush" : "heavy"}>{title}</h1>
        {#if lede}
          <RichText html={lede} className="hero-lede" />
        {/if}
      </div>

      <div class="margin-col">
        <dl class="meta">
          {#if published}
            <div class="meta-row">
              <dt>Written</dt>
              <dd><time datetime={published.iso}>{published.long}</time></dd>
            </div>
          {/if}
          {#if updated}
            <div class="meta-row">
              <dt>Revised</dt>
              <dd><time datetime={updated.iso}>{updated.long}</time></dd>
            </div>
          {/if}
          {#if author}
            <div class="meta-row">
              <dt>By</dt>
              <dd>{author}</dd>
            </div>
          {/if}
          {#if readingMinutes}
            <div class="meta-row">
              <dt>Reading</dt>
              <dd>{readingMinutes} min</dd>
            </div>
          {/if}
          {#if categories.length > 1}
            <div class="meta-row">
              <dt>Filed under</dt>
              <dd>{@render linkList(categories, "")}</dd>
            </div>
          {/if}
          {#if topicList.length > 0}
            <div class="meta-row">
              <dt>Topics</dt>
              <dd>{@render linkList(topicList, "#")}</dd>
            </div>
          {/if}
        </dl>
      </div>
    </div>
  </header>
{/if}

<style>
  @layer components {
    /* Subgrid: the title column shares the article's col-4 start line. */
    .hero-blog {
      grid-column: content;
      display: grid;
      grid-template-columns: subgrid;
      row-gap: clamp(1.5rem, 4vw, 3.5rem);

      & > :global(*) {
        grid-column: 1 / -1;
      }
    }

    .spread {
      grid-column: 1 / -1;
      display: grid;
      grid-template-columns: subgrid;
      row-gap: 2rem;
    }

    .title-col,
    .margin-col {
      grid-column: 1 / -1;
      min-inline-size: 0;
    }

    .title-col {
      display: grid;
      justify-items: start;
      gap: 1rem;
    }

    /* Meta as one quiet row under the title: label over value, no rules. */
    .margin-col {
      display: flex;
    }

    .kicker {
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;

      & a {
        color: inherit;
      }
    }

    .title {
      max-inline-size: 22ch;
      overflow-wrap: break-word;
      hyphens: manual;
      text-wrap: balance;

      &[data-style="brush"] {
        font-family: var(--font-display);
        font-weight: 900;
        font-size: var(--text-6xl);
        line-height: 0.86;
        letter-spacing: 0.005em;
        text-transform: uppercase;
        max-inline-size: 14ch;
      }

      &[data-style="heavy"] {
        font-family: var(--font-body);
        font-weight: 900;
        font-size: var(--text-4xl);
        line-height: 0.98;
        letter-spacing: -0.035em;
      }
    }

    .meta {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem clamp(1.5rem, 3vw, 2.5rem);
      margin: 0;
      font-size: var(--text-sm);
      line-height: 1.35;
    }

    .meta-row {
      display: grid;
      gap: 0.2rem;
    }

    dt {
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
      color: var(--color-ink-soft);
    }

    dd {
      margin: 0;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }

    .inline-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.15rem 0.75rem;
      margin: 0;
      padding: 0;
      list-style: none;

      & a {
        color: inherit;
      }
    }

    .back {
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
      color: inherit;
      justify-self: start;
      margin-block-end: clamp(0.5rem, 2vw, 1.5rem);
    }

    :global(:where([data-theme="dark"])) dt {
      color: inherit;
    }
  }

  @layer utilities {
    .hero-blog :global(.hero-lede) {
      max-inline-size: var(--measure);
      font-size: var(--text-lg);
      line-height: var(--leading-snug);
      font-weight: 500;
    }
  }
</style>
