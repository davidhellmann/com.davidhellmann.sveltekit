<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import RunningHead from "#lib/components/diary/RunningHead.svelte";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import HandNote from "#lib/components/diary/HandNote.svelte";
  import InkRule from "#lib/components/diary/InkRule.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import { toFolio } from "#lib/components/blog/diary.js";

  /**
   * Chapter opener for the diary index, category and tag pages:
   * running head, kanji banner + brush title (h1) on the left, lede and a
   * handwritten aside on the right, closed by a thick brushed rule.
   */
  type DiaryOpenerProps = {
    compName?: string;
    className?: string;
    title: string;
    kicker?: string;
    jp?: string;
    runningSection: string;
    runningJp?: string;
    /** Rich-text lede from the CMS. */
    html?: string;
    /** Handwritten aside (Kalam). */
    note?: string;
    totalItems?: number;
    page?: number;
    totalPages?: number;
    backLink?: { href: string; text: string };
  };

  const {
    compName = "DiaryOpener",
    className,
    title,
    kicker,
    jp,
    runningSection,
    runningJp,
    html,
    note,
    totalItems,
    page = 1,
    totalPages = 1,
    backLink
  }: DiaryOpenerProps = $props();

  const pageLabel = $derived(totalPages > 1 ? `Page ${toFolio(page)} of ${toFolio(totalPages)}` : undefined);
</script>

<header class={cx("diary-opener", className)} data-comp={compName}>
  <RunningHead section={runningSection} jp={runningJp} folio={page} className="opener-running-head" />

  <div class="spread">
    <SectionTitle tag="h1" {title} {jp} {kicker} size="xl" className="opener-title" />

    <div class="text">
      {#if html && page === 1}
        <RichText {html} className="opener-lede" />
      {/if}
      {#if note && page === 1}
        <HandNote size="lg" arrow="down" className="opener-note">{note}</HandNote>
      {/if}
      {#if totalItems !== undefined || pageLabel || backLink}
        <p class="meta">
          {#if totalItems !== undefined}
            <span>{totalItems} {totalItems === 1 ? "entry" : "entries"}</span>
          {/if}
          {#if pageLabel}<span>{pageLabel}</span>{/if}
          {#if backLink}<a class="back" href={backLink.href}>← {backLink.text}</a>{/if}
        </p>
      {/if}
    </div>
  </div>

  <InkRule weight="thick" />
</header>

<style>
  @layer components {
    .diary-opener {
      display: grid;
      gap: clamp(1.5rem, 4vw, 3.5rem);
    }

    .spread {
      display: grid;
      gap: clamp(1.75rem, 4vw, 3rem) var(--col-gap);
      align-items: end;

      @media (width >= 64rem) {
        grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
      }
    }

    .text {
      display: grid;
      gap: 1.25rem;
      justify-items: start;
      max-inline-size: var(--measure);
    }

    .meta {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem 1.25rem;
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
      font-variant-numeric: tabular-nums;
    }

    .back {
      color: inherit;
      text-decoration: underline var(--rule-hair);
      text-underline-offset: 0.3em;

      &:hover,
      &:focus-visible {
        text-decoration-thickness: 2px;
      }
    }
  }

  @layer utilities {
    .diary-opener :global(.opener-lede) {
      font-size: var(--text-lg);
      line-height: var(--leading-snug);
    }

    .diary-opener :global(.opener-note) {
      rotate: -2deg;
      transform-origin: left center;
    }
  }
</style>
