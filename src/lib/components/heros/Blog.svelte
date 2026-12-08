<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import RunningHead from "#lib/components/diary/RunningHead.svelte";
  import KanjiTag from "#lib/components/diary/KanjiTag.svelte";
  import InkRule from "#lib/components/diary/InkRule.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import { cleanTitle, isShortTitle, toFolioDate } from "#lib/components/blog/diary.js";
  import { jp } from "#lib/data/japanese.js";

  type LinkItem = { title?: string; url?: string } | undefined;

  /**
   * Article opener ("the konbini spread"): running head, kanji banner and the
   * meta column in the left margin, title + brushed rule + standfirst on the right.
   * Short titles are set in brush caps, long ones in heavy Figtree.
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
  const runningSection = $derived(primaryCategory ? `Blog · ${primaryCategory}` : "Blog");
  const runningFolio = $derived(published ? `${published.day}·${published.month}·${published.year}` : undefined);
</script>

{#snippet linkList(items: LinkItem[], prefix: string)}
  <ul class="inline-list" role="list">
    {#each items as item, i (item?.url ?? i)}
      <li>
        {#if item?.url}<a href={item.url}>{prefix}{item.title}</a>{:else}{prefix}{item?.title}{/if}
      </li>
    {/each}
  </ul>
{/snippet}

{#if title}
  <header data-comp={compName} class={cx("hero-blog", className)}>
    <RunningHead section={runningSection} jp={jp.titleShort} folio={runningFolio} className="hero-running-head" />

    <div class="spread">
      <div class="title-col">
        {#if primaryCategory}
          <p class="kicker">
            {#if categories[0]?.url}<a href={categories[0].url}>{primaryCategory}</a>{:else}{primaryCategory}{/if}
          </p>
        {/if}
        <h1 class="title" data-style={isShort ? "brush" : "heavy"}>{title}</h1>
        <InkRule weight="thick" className="hero-rule" />
        {#if lede}
          <RichText html={lede} className="hero-lede" />
        {/if}
      </div>

      <div class="margin-col">
        <KanjiTag text={jp.blog} label="Diary" size="lg" className="hero-tag" />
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
        {#if backButton?.url && backButton?.title}
          <a class="back" href={backButton.url}><span aria-hidden="true">←</span> {backButton.title}</a>
        {/if}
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

      @media (width >= 64rem) {
        grid-column: col-4 / content-end;
        grid-row: 1;
      }
    }

    .margin-col {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      align-items: start;
      align-content: start;
      gap: 1.25rem;

      @media (width >= 64rem) {
        grid-column: col-1 / span 3;
        grid-row: 1;
        grid-template-columns: minmax(0, 1fr);
        justify-items: start;
        gap: 1.75rem;
      }
    }

    .kicker {
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;

      & a {
        color: inherit;
        text-decoration: none;

        &:hover,
        &:focus-visible {
          text-decoration: underline var(--rule-thin);
          text-underline-offset: 0.3em;
        }
      }
    }

    .title {
      max-inline-size: 22ch;
      overflow-wrap: anywhere;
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
      display: grid;
      gap: 0.85rem;
      margin: 0;
      font-size: var(--text-sm);
      line-height: 1.35;
    }

    .meta-row {
      display: grid;
      gap: 0.15rem;
      padding-block-start: 0.6rem;
      border-block-start: var(--rule-hair) solid currentColor;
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
        text-decoration: underline var(--rule-hair);
        text-underline-offset: 0.2em;

        &:hover,
        &:focus-visible {
          text-decoration-thickness: 2px;
        }
      }
    }

    .back {
      grid-column: 1 / -1;
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
      color: inherit;
      text-decoration: none;

      &:hover,
      &:focus-visible {
        text-decoration: underline var(--rule-thin);
        text-underline-offset: 0.35em;
      }
    }

    :global(:where([data-theme="dark"])) dt {
      color: inherit;
    }
  }

  @layer utilities {
    .hero-blog :global(.hero-rule) {
      inline-size: min(100%, 22rem);
    }

    .hero-blog :global(.hero-lede) {
      max-inline-size: var(--measure);
      font-size: var(--text-lg);
      line-height: var(--leading-snug);
      font-weight: 500;
    }
  }
</style>
