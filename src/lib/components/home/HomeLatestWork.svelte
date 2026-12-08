<script lang="ts">
  import { toFolioDate } from "#lib/components/blog/diary.js";
  import { cx } from "#lib/utils/classNames.js";
  import Image from "#lib/components/media/Image.svelte";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import RunningHead from "#lib/components/diary/RunningHead.svelte";
  import TocEntry from "#lib/components/diary/TocEntry.svelte";
  import HandNote from "#lib/components/diary/HandNote.svelte";
  import { useWaypoint } from "#lib/actions/action.waypoint.js";
  import { jp } from "#lib/data/japanese.js";
  import { pluralize } from "#lib/components/home/home-content.js";
  import type { WorkCardEntry } from "#lib/types/content.js";

  /** Latest project as a "recipe of the day", the next few as a short menu. */
  type HomeLatestWorkProps = {
    compName?: string;
    className?: string;
    entries: WorkCardEntry[];
    total: number;
    folio: number;
  };

  const { compName = "HomeLatestWork", className, entries, total, folio }: HomeLatestWorkProps = $props();

  let featured = $derived(entries[0]);
  let menu = $derived(entries.slice(1, 4));

  const firstTitle = (items?: ({ title?: string } | undefined)[]) =>
    items?.map((item) => item?.title).find((title): title is string => Boolean(title));

  let meta = $derived(
    featured
      ? [
          { label: "Client", value: firstTitle(featured.client) },
          { label: "Type", value: firstTitle(featured.workType) },
          { label: "Agency", value: firstTitle(featured.agency) },
          { label: "Served", value: toFolioDate(featured.postDate)?.year }
        ].filter((row): row is { label: string; value: string } => Boolean(row.value))
      : []
  );
</script>

{#if featured}
  <section
    class={cx("home-latest-work fluid-grid", className)}
    data-comp={compName}
    aria-labelledby="home-latest-work-title"
    use:useWaypoint
    data-waypoint
  >
    <RunningHead section="Work" jp={jp.work} {folio} className="spread-head span-content" />

    <div class="plate is-fadeInUp" data-waypoint-target>
      {#if featured.image?.[0]}
        <a class="plate-link" href={featured.url} tabindex="-1" aria-hidden="true">
          <Image className="plate-image" image={featured.image[0]} decorative sizes="(min-width: 64rem) 55vw, 100vw" />
        </a>
      {/if}
    </div>

    <div class="recipe">
      <SectionTitle
        id="home-latest-work-title"
        title="Recipe of the day"
        jp={jp.latest}
        kicker="Fresh from the workshop"
        size="md"
      />

      <h3 class="recipe-title">
        <a class="recipe-title-link" href={featured.url}>{featured.title}</a>
      </h3>

      {#if meta.length}
        <dl class="recipe-meta">
          {#each meta as row (row.label)}
            <div class="meta-row">
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          {/each}
        </dl>
      {/if}

      {#if featured.descriptionPlain}
        <p class="recipe-description">{featured.descriptionPlain}</p>
      {/if}

      <a class="recipe-cta" href={featured.url}>
        Read the recipe<span class="sr-only">: {featured.title}</span>
        <span aria-hidden="true">→</span>
      </a>
    </div>

    <div class="menu">
      {#if menu.length}
        <h3 class="menu-title">Also on the menu</h3>
        <ul class="menu-list">
          {#each menu as entry (entry.id)}
            <TocEntry
              className="menu-entry"
              href={entry.url}
              title={entry.title ?? ""}
              folio={toFolioDate(entry.postDate)?.year}
              description={firstTitle(entry.client) ?? firstTitle(entry.workType)}
              headingTag="span"
            />
          {/each}
        </ul>
      {/if}
      <p class="menu-more">
        <a class="chapter-link" href="/work">
          All {pluralize(total, "project")} <span aria-hidden="true">→</span>
        </a>
        <HandNote tag="span" size="sm">pick a dish</HandNote>
      </p>
    </div>
  </section>
{/if}

<style>
  @layer components {
    .home-latest-work {
      row-gap: clamp(1.75rem, 4vw, 3.5rem);
      padding-block: clamp(3rem, 7vw, 7rem);
      color: var(--color-ink);
    }

    .plate,
    .recipe,
    .menu {
      grid-column: content;
      min-inline-size: 0;
    }

    .plate {
      display: grid;
      gap: 0.6rem;
      align-content: start;
    }

    .plate-link {
      display: block;
      overflow: hidden;
    }

    .recipe {
      display: grid;
      gap: clamp(1.25rem, 2vw, 1.75rem);
      align-content: start;
    }

    .recipe-title {
      font-family: var(--font-body);
      font-size: var(--text-2xl);
      font-weight: 800;
      line-height: 1.05;
      letter-spacing: -0.015em;
      text-wrap: balance;
    }

    .recipe-title-link {
      color: inherit;
      text-decoration: none;

      &:hover {
        text-decoration: underline;
        text-decoration-thickness: 2px;
        text-underline-offset: 0.12em;
      }
    }

    .recipe-meta {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
      gap: 1rem clamp(1rem, 2vw, 1.75rem);
      margin: 0;
      padding-block-start: 1rem;
      border-block-start: var(--rule-hair) solid currentColor;
    }

    .meta-row {
      display: grid;
      gap: 0.3rem;
      align-content: start;
    }

    dt {
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
    }

    dd {
      margin: 0;
      font-size: var(--text-sm);
      font-weight: 600;
      line-height: var(--leading-snug);
    }

    .recipe-description {
      max-inline-size: var(--measure);
      font-size: var(--text-base);
      line-height: var(--leading-relaxed);
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 6;
      line-clamp: 6;
      overflow: hidden;
    }

    .recipe-cta,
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

    .menu {
      display: grid;
      gap: 1.25rem;
      align-content: start;
      padding-block-start: clamp(0.5rem, 2vw, 1.5rem);
    }

    .menu-title {
      font-size: var(--text-xs);
      font-weight: 800;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
    }

    .menu-list {
      display: grid;
      gap: 1.1rem;
      margin: 0;
      padding: 0;
    }

    .menu-more {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 0.5rem 1.25rem;
    }

    @media (width >= 64rem) {
      .plate {
        grid-column: col-1 / span 7;
        grid-row: 2 / span 2;
      }

      .recipe {
        grid-column: col-8 / span 5;
        grid-row: 2;
        padding-inline-start: clamp(0rem, 1.5vw, 1.5rem);
      }

      .menu {
        grid-column: col-8 / span 5;
        grid-row: 3;
        padding-inline-start: clamp(0rem, 1.5vw, 1.5rem);
      }
    }
  }

  @layer utilities {
    .home-latest-work :global(.spread-head) {
      padding-block-end: 0.85rem;
      border-block-end: var(--rule-hair) solid currentColor;
    }

    .home-latest-work :global(.plate-image) {
      display: block;
      aspect-ratio: 4 / 3;
      block-size: auto;
      filter: grayscale(1) contrast(1.05);
      transition: filter 400ms var(--ease-out);
    }

    .home-latest-work:has(:is(.plate-link, .recipe-title-link, .recipe-cta):is(:hover, :focus-visible))
      :global(.plate-image) {
      filter: none;
    }

    .home-latest-work :global(.menu-entry .title) {
      font-size: var(--text-base);
    }

    .home-latest-work :global(.menu-entry .description) {
      margin-block-start: 0.25em;
    }

    @media (prefers-reduced-motion: reduce) {
      .home-latest-work :global(.plate-image) {
        transition: none;
      }
    }
  }
</style>
