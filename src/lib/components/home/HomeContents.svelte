<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import TocEntry from "#lib/components/diary/TocEntry.svelte";
  import { jp } from "#lib/data/japanese.js";
  import type { HomeChapter } from "#lib/components/home/home-content.js";

  /**
   * Contents: one butter spread with the four chapters. Title on the left,
   * the chapter list on the right on wide screens; stacked on mobile.
   */
  type HomeContentsProps = {
    compName?: string;
    className?: string;
    id: string;
    chapters: HomeChapter[];
  };

  const { compName = "HomeContents", className, id, chapters }: HomeContentsProps = $props();
</script>

<section
  class={cx("home-contents fluid-grid page-butter", className)}
  data-comp={compName}
  {id}
  aria-labelledby={`${id}-title`}
>
  <div class="contents-title">
    <SectionTitle id={`${id}-title`} title="Contents" jp={jp.contents} kicker="Four chapters" size="lg" />
  </div>

  <ol class="toc" aria-label="Chapters">
    {#each chapters as chapter (chapter.key)}
      <TocEntry
        className="contents-entry"
        href={chapter.href}
        headingTag="h3"
        title={chapter.title}
        folio={chapter.count}
        description={chapter.description}
      >
        <span class="entry-jp" lang="ja" aria-hidden="true">{chapter.jp}</span>
      </TocEntry>
    {/each}
  </ol>
</section>

<style>
  @layer components {
    .home-contents {
      row-gap: clamp(2rem, 5vw, 3.5rem);
      padding-block: clamp(3.5rem, 8vw, 8rem);
      color: var(--color-ink);
    }

    .contents-title,
    .toc {
      grid-column: content;
      min-inline-size: 0;
    }

    .toc {
      display: grid;
      gap: clamp(1.75rem, 3vw, 2.75rem);
      margin: 0;
      padding: 0;
    }

    .entry-jp {
      position: absolute;
      inset-block-start: 0.35em;
      inset-inline-start: 0;
      font-family: var(--font-jp);
      font-size: var(--text-sm);
      line-height: 1;
      writing-mode: vertical-rl;
      text-orientation: upright;
      letter-spacing: 0.15em;
    }

    @media (width >= 64rem) {
      .contents-title {
        grid-column: col-1 / span 4;
        align-self: start;
      }

      .toc {
        grid-column: col-6 / span 7;
      }
    }
  }

  @layer utilities {
    .home-contents :global(.contents-entry) {
      position: relative;
      padding-inline-start: 2.25rem;
    }

    .home-contents :global(.contents-entry .title) {
      font-size: var(--text-2xl);
    }

    .home-contents :global(.contents-entry .folio) {
      font-size: var(--text-sm);
      font-weight: 600;
    }

    .home-contents :global(.contents-entry .leader) {
      background-image: linear-gradient(var(--color-ink) 0 0);
    }

    .home-contents :global(.contents-entry .description) {
      color: var(--color-ink-soft);
      max-inline-size: 46ch;
    }
  }
</style>
