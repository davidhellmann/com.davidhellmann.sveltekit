<script lang="ts">
  import type { HTMLLiAttributes } from "svelte/elements";
  import { cx } from "#lib/utils/classNames.js";
  import { toFolioDate } from "#lib/components/blog/diary.js";

  /**
   * One diary entry as a table-of-contents row:
   *   CATEGORY
   *   Title ———————————————— 08 Dec
   *   Optional excerpt
   * Renders the `<li>`; use inside an `<ol>`.
   */
  type DiaryEntryProps = {
    compName?: string;
    className?: string;
    href: string;
    title: string;
    postDate?: unknown;
    category?: string;
    excerpt?: string;
    headingTag?: "h2" | "h3" | "h4";
  } & Omit<HTMLLiAttributes, "class" | "title">;

  const {
    compName = "DiaryEntry",
    className,
    href,
    title,
    postDate,
    category,
    excerpt,
    headingTag = "h3",
    ...rest
  }: DiaryEntryProps = $props();

  const date = $derived(toFolioDate(postDate));
</script>

<li class={cx("diary-entry", className)} data-comp={compName} {...rest}>
  <a class="row" {href}>
    {#if category}<span class="kicker">{category}</span>{/if}
    <div class="line">
      <svelte:element this={headingTag} class="title">{title}</svelte:element>
      <span class="leader" aria-hidden="true"></span>
      {#if date}
        <time class="folio" datetime={date.iso} title={date.long}>
          <span class="day">{date.day}</span>
          <span class="month">{date.monthName}</span>
        </time>
      {/if}
    </div>
  </a>
  {#if excerpt}
    <p class="excerpt">{excerpt}</p>
  {/if}
</li>

<style>
  @layer components {
    .diary-entry {
      list-style: none;
      /* One line per row: the leader. No separator rules between entries. */
      padding-block: clamp(0.85rem, 1.6vw, 1.25rem);
    }

    .row {
      display: grid;
      gap: 0.35rem;
      color: inherit;
      text-decoration: none;
    }

    .kicker {
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
      color: var(--color-ink-soft);
    }

    .line {
      display: flex;
      align-items: baseline;
      align-items: last baseline;
      gap: 0.6em;
    }

    .title {
      flex: 0 1 auto;
      min-inline-size: 0;
      margin: 0;
      font-family: var(--font-body);
      font-size: var(--text-lg);
      font-weight: 800;
      line-height: 1.12;
      letter-spacing: -0.015em;
      text-wrap: balance;
      overflow-wrap: break-word;
      color: inherit;
    }

    .leader {
      flex: 1 1 1.5rem;
      min-inline-size: 1.5rem;
      block-size: 3px;
      background: linear-gradient(var(--color-graphite) 0 0) 0 100% / 100% 1px no-repeat;
      translate: 0 calc(-0.3em + 1px);
      transition: background-size var(--default-transition-duration) var(--default-transition-timing-function);
    }

    .folio {
      flex: none;
      display: inline-flex;
      align-items: baseline;
      gap: 0.3em;
      font-size: var(--text-sm);
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }

    .day {
      font-weight: 800;
    }

    .month {
      font-size: var(--text-xs);
      letter-spacing: var(--tracking-wider);
      text-transform: uppercase;
    }

    .excerpt {
      margin-block-start: 0.55rem;
      max-inline-size: var(--measure);
      font-size: var(--text-sm);
      line-height: var(--leading-relaxed);
      color: var(--color-ink-soft);
      display: -webkit-box;
      -webkit-line-clamp: 3;
      line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .row:hover .title,
    .row:focus-visible .title {
      text-decoration: underline var(--rule-thin);
      text-underline-offset: 0.18em;
    }

    .row:hover .leader,
    .row:focus-visible .leader {
      background-image: linear-gradient(currentColor 0 0);
      background-size: 100% 3px;
    }

    :global(:where([data-theme="dark"])) .diary-entry {
      border-color: color-mix(in oklch, currentColor 25%, transparent);
    }

    :global(:where([data-theme="dark"])) :is(.kicker, .excerpt) {
      color: inherit;
    }
  }
</style>
