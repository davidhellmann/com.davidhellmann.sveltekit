<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import JumpLink from "#lib/components/diary/JumpLink.svelte";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import TocEntry from "#lib/components/diary/TocEntry.svelte";
  import { jp } from "#lib/data/japanese.js";
  import type { HomeChapter } from "#lib/components/home/home-content.js";

  /**
   * Contents: one butter spread with the four chapters. Title on the left,
   * the chapter list on the right on wide screens; stacked on mobile.
   */
  type HomeContentsProps = {
    /** Section the handwritten jump link at the end leads to. */
    nextId?: string;
    compName?: string;
    className?: string;
    id: string;
    chapters: HomeChapter[];
  };

  const { compName = "HomeContents", className, nextId, id, chapters }: HomeContentsProps = $props();
</script>

<section
  class={cx("home-contents fluid-grid page-butter", className)}
  data-comp={compName}
  {id}
  aria-labelledby={`${id}-title`}
>
  <div class="contents-title">
    <SectionTitle id={`${id}-title`} title="Contents" jp={jp.contents} kicker="Four chapters" size="md" />
  </div>

  <ol class="toc" aria-label="Chapters">
    {#each chapters as chapter (chapter.key)}
      <TocEntry
        className="contents-entry"
        href={chapter.href}
        headingTag="h3"
        solidMarker
        title={chapter.title}
        folio={chapter.count}
        description={chapter.description}
      >
        <span class="entry-jp" lang="ja" aria-hidden="true">{chapter.jp}</span>
      </TocEntry>
    {/each}
  </ol>
  {#if nextId}<JumpLink to={nextId} label="Next: latest project" className="span-content" />{/if}
</section>

<style>
  @layer components {
    .home-contents {
      row-gap: clamp(2rem, 5vw, 3.5rem);
      --tilt: clamp(1.25rem, 3.5vw, 3.5rem);

      padding-block: calc(clamp(3.5rem, 8vw, 8rem) + var(--tilt));
      color: var(--color-ink);
      /* Hand-cut sheet: the top edge rises to the right, the bottom falls to
         the right, both slightly uneven instead of ruler-straight. */
      clip-path: polygon(
        0 var(--tilt),
        23% calc(var(--tilt) * 0.72),
        51% calc(var(--tilt) * 0.5),
        78% calc(var(--tilt) * 0.18),
        100% 0,
        100% 100%,
        74% calc(100% - var(--tilt) * 0.3),
        47% calc(100% - var(--tilt) * 0.55),
        22% calc(100% - var(--tilt) * 0.8),
        0 calc(100% - var(--tilt))
      );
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

    /* Vertical kanji in front of the title, hidden until the row is hovered,
       then drawn top to bottom. Physical top/left on purpose: logical insets
       would follow the vertical writing mode of the label itself. */
    .entry-jp {
      display: none;
    }

    @media (width >= 48rem) and (hover: hover) {
      .entry-jp {
        position: absolute;
        top: 0.3rem;
        left: 0;
        display: block;
        font-family: var(--font-jp);
        font-size: var(--text-2xl);
        line-height: 1;
        writing-mode: vertical-rl;
        text-orientation: upright;
        letter-spacing: 0.08em;
        clip-path: inset(0 0 100% 0);
      }

      :global(.contents-entry):is(:hover, :focus-within) .entry-jp {
        clip-path: inset(0 0 0 0);
      }
    }

    @media (width >= 48rem) and (hover: hover) and (prefers-reduced-motion: no-preference) {
      .entry-jp {
        transition: clip-path 380ms var(--ease-out);
      }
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

      @media (width >= 48rem) and (hover: hover) {
        padding-inline-start: 3.5rem;
      }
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
