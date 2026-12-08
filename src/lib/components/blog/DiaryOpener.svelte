<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import InkIllustration from "#lib/components/diary/InkIllustration.svelte";
  import type { IllustrationName } from "#lib/illustrations/manifest.js";

  /**
   * Opener for the blog and photos indexes, categories and tags, inside a black PageBand:
   * eyebrow, large title, lede and the entry count stacked on the left; an
   * optional ink drawing on the right (first page only).
   */
  type DiaryOpenerProps = {
    compName?: string;
    className?: string;
    title: string;
    kicker?: string;
    jp?: string;
    /** Rich-text lede from the CMS. */
    html?: string;
    totalItems?: number;
    /** What `totalItems` counts, singular and plural. */
    itemLabel?: [string, string];
    page?: number;
    totalPages?: number;
    backLink?: { href: string; text: string };
    /** Ink drawing under the lede, first page only. */
    illustration?: IllustrationName;
  };

  const {
    compName = "DiaryOpener",
    className,
    title,
    kicker,
    jp,
    html,
    totalItems,
    itemLabel = ["entry", "entries"],
    page = 1,
    totalPages = 1,
    backLink,
    illustration
  }: DiaryOpenerProps = $props();

  const pageLabel = $derived(totalPages > 1 ? `Page ${page} of ${totalPages}` : undefined);
</script>

<header class={cx("diary-opener", className)} data-comp={compName}>
  <div class="spread" data-art={illustration && page === 1 ? "" : undefined}>
    <div class="text">
      <SectionTitle tag="h1" {title} {jp} {kicker} size="xl" className="opener-title" />
      {#if html && page === 1}
        <RichText {html} className="opener-lede" />
      {/if}
      {#if totalItems !== undefined || pageLabel || backLink}
        <p class="meta">
          {#if totalItems !== undefined}
            <span>{totalItems} {totalItems === 1 ? itemLabel[0] : itemLabel[1]}</span>
          {/if}
          {#if pageLabel}<span>{pageLabel}</span>{/if}
          {#if backLink}<a class="back marker" href={backLink.href}>← {backLink.text}</a>{/if}
        </p>
      {/if}
    </div>

    {#if illustration && page === 1}
      <InkIllustration name={illustration} className="opener-drawing" sizes="(min-width: 64rem) 36vw, 90vw" />
    {/if}
  </div>
</header>

<style>
  @layer components {
    .diary-opener {
      display: grid;
      gap: clamp(1.5rem, 4vw, 3.5rem);
    }

    .spread {
      display: grid;
      gap: clamp(2.5rem, 5vw, 4rem) var(--col-gap);

      @media (width >= 64rem) {
        &[data-art] {
          grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
          align-items: center;
        }
      }
    }

    .text {
      display: grid;
      gap: clamp(1.25rem, 2.5vw, 2rem);
      justify-items: start;
      min-inline-size: 0;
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
    }
  }

  @layer utilities {
    .diary-opener :global(.opener-lede) {
      max-inline-size: var(--measure);
      font-size: var(--text-xl);
      line-height: var(--leading-snug);
    }

    .diary-opener :global(.opener-drawing) {
      justify-self: end;
      inline-size: 100%;
      max-inline-size: 34rem;
    }
  }
</style>
