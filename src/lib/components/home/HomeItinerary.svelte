<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import RunningHead from "#lib/components/diary/RunningHead.svelte";
  import TocEntry from "#lib/components/diary/TocEntry.svelte";
  import NumberDot from "#lib/components/diary/NumberDot.svelte";
  import HandNote from "#lib/components/diary/HandNote.svelte";
  import SiteMapArchipelago from "#lib/components/illustrations/SiteMapArchipelago.svelte";
  import { jp } from "#lib/data/japanese.js";
  import type { HomeChapter } from "#lib/components/home/home-content.js";

  /**
   * "Our itinerary" spread: butter left page with the table of contents,
   * white right page with the hand-drawn map of this site.
   */
  type HomeItineraryProps = {
    compName?: string;
    className?: string;
    id: string;
    chapters: HomeChapter[];
  };

  const { compName = "HomeItinerary", className, id, chapters }: HomeItineraryProps = $props();
</script>

<section class={cx("home-itinerary fluid-grid", className)} data-comp={compName} {id} aria-labelledby={`${id}-title`}>
  <div class="page page-left page-butter" aria-hidden="true"></div>

  <div class="verso">
    <RunningHead section="Itinerary" jp={jp.itinerary} folio={2} verso className="itinerary-head" />

    <SectionTitle id={`${id}-title`} title="Our itinerary" jp={jp.itinerary} kicker="Contents" size="xl" />

    <ol class="toc" aria-label="Chapters">
      {#each chapters as chapter (chapter.key)}
        <TocEntry
          className="itinerary-entry"
          href={chapter.href}
          title={chapter.title}
          folio={chapter.folio}
          folioLabel={chapter.folioLabel}
          description={chapter.description}
        >
          <span class="entry-mark" aria-hidden="true">
            <NumberDot n={chapter.number} size="md" decorative />
            <span class="entry-jp" lang="ja">{chapter.jp}</span>
          </span>
        </TocEntry>
      {/each}
    </ol>

    <HandNote className="itinerary-note" size="md" arrow="up">Folios count the pages in each chapter</HandNote>
  </div>

  <div class="recto">
    <RunningHead section="A map of this site" jp={jp.overview} folio={3} className="itinerary-head" />

    <figure class="map">
      <nav aria-label="Map of this site">
        <SiteMapArchipelago {chapters} />
      </nav>
      <figcaption class="map-caption">
        <HandNote tag="span" size="md" arrow="up">
          Not to scale. Every island is a chapter: tap one to land there.
        </HandNote>
      </figcaption>
    </figure>
  </div>
</section>

<style>
  @layer components {
    .home-itinerary {
      position: relative;
      row-gap: 0;
      color: var(--color-ink);
      isolation: isolate;
    }

    /* Mobile: the butter page wraps the contents only. */
    .page-left {
      grid-column: full;
      grid-row: 1;
      z-index: -1;
    }

    .verso,
    .recto {
      grid-column: content;
      padding-block: clamp(3rem, 7vw, 7rem);
      min-inline-size: 0;
    }

    .verso {
      grid-row: 1;
      display: grid;
      gap: clamp(2rem, 4vw, 3.5rem);
      align-content: start;
    }

    .recto {
      grid-row: 2;
      display: grid;
      gap: clamp(1.5rem, 3vw, 2.5rem);
      align-content: start;
    }

    .toc {
      display: grid;
      gap: clamp(1.5rem, 2.5vw, 2.25rem);
      padding: 0;
      margin: 0;
      counter-reset: none;
    }

    .entry-mark {
      position: absolute;
      inset-block-start: 0.1em;
      inset-inline-start: 0;
      display: grid;
      justify-items: center;
      gap: 0.5rem;
    }

    .entry-jp {
      font-family: var(--font-jp);
      font-size: var(--text-xs);
      line-height: 1;
      writing-mode: vertical-rl;
      text-orientation: upright;
      letter-spacing: 0.15em;
    }

    .map {
      display: grid;
      gap: 1rem;
      margin: 0;
    }

    .map-caption {
      justify-self: start;
      max-inline-size: 34ch;
    }

    /* Wide: an open book. Butter verso up to the gutter, white recto beyond. */
    @media (width >= 64rem) {
      .page-left {
        grid-column: full-start / col-7;
        grid-row: 1;
        margin-inline-end: calc(var(--col-gap) / 2);
      }

      .verso {
        grid-column: col-1 / span 6;
        grid-row: 1;
        padding-inline-end: clamp(1rem, 3vw, 3.5rem);
      }

      .recto {
        grid-column: col-7 / span 6;
        grid-row: 1;
        padding-inline-start: clamp(1rem, 2.5vw, 3rem);
      }
    }
  }

  @layer utilities {
    .home-itinerary :global(.itinerary-head) {
      padding-block-end: 0.85rem;
      border-block-end: var(--rule-hair) solid currentColor;
    }

    .home-itinerary :global(.itinerary-entry) {
      position: relative;
      padding-inline-start: 2.75rem;
    }

    .home-itinerary :global(.itinerary-entry .title) {
      font-size: var(--text-xl);
    }

    .home-itinerary :global(.itinerary-entry .folio) {
      font-size: var(--text-base);
      font-weight: 600;
    }

    .home-itinerary :global(.itinerary-entry .leader) {
      border-block-end-color: var(--color-ink);
    }

    .home-itinerary :global(.itinerary-entry .description) {
      color: var(--color-ink-soft);
      max-inline-size: 46ch;
    }

    .home-itinerary :global(.itinerary-note) {
      justify-self: end;
      max-inline-size: 26ch;
      text-align: end;
    }
  }
</style>
