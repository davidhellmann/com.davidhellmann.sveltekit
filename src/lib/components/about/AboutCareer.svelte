<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import { jp } from "#lib/data/japanese.js";
  import type { CurriculumVitaeEntry } from "#lib/types/content.js";
  import RunningHead from "#lib/components/diary/RunningHead.svelte";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import TocEntry from "#lib/components/diary/TocEntry.svelte";
  import HandNote from "#lib/components/diary/HandNote.svelte";
  import { toYearSpan } from "./about-dates.js";

  /** Career as a travel itinerary: role ——— years, then "at Company · Location". */
  type AboutCareerProps = {
    compName?: string;
    className?: string;
    items?: (CurriculumVitaeEntry | undefined | null)[] | null;
    folio?: number;
  };

  const { compName = "AboutCareer", className, items, folio }: AboutCareerProps = $props();

  let stops = $derived(
    (items ?? []).flatMap((item) => {
      if (!item || item.__typename !== "block_curriculumVitae_Entry" || !item.position) return [];
      const company = item.company?.[0];
      const isCompany = company?.__typename === "page_company_Entry";
      return [
        {
          id: item.id ?? item.position,
          position: item.position,
          company: isCompany ? company.title : undefined,
          companyUrl: isCompany ? (company.hyperLink?.[0]?.url ?? undefined) : undefined,
          location: item.location ?? undefined,
          current: Boolean(item.currentPosition),
          span: toYearSpan(item.dateStart, item.dateEnd, Boolean(item.currentPosition))
        }
      ];
    })
  );
</script>

{#if stops.length}
  <section class={cx("about-career fluid-grid", className)} data-comp={compName} aria-labelledby="about-career-title">
    <RunningHead className="career-head" section="Career" jp={jp.career} {folio} />

    <SectionTitle
      className="career-title"
      id="about-career-title"
      title="Career"
      kicker="The itinerary so far"
      jp={jp.career}
      size="lg"
    />

    <ol class="itinerary">
      {#each stops as stop (stop.id)}
        <TocEntry
          className="stop"
          title={stop.position}
          folio={stop.span?.label}
          folioLabel={stop.span?.spoken}
          headingTag="h3"
        >
          {#if stop.company || stop.location}
            <p class="stop-meta">
              {#if stop.company}
                at
                {#if stop.companyUrl}
                  <a href={stop.companyUrl}>{stop.company}</a>
                {:else}
                  <span class="stop-company">{stop.company}</span>
                {/if}
              {/if}
              {#if stop.company && stop.location}<span aria-hidden="true">·</span>{/if}
              {#if stop.location}<span>{stop.location}</span>{/if}
              {#if stop.current}
                <HandNote tag="span" size="sm" arrow="left" className="stop-now">currently here</HandNote>
              {/if}
            </p>
          {/if}
        </TocEntry>
      {/each}
    </ol>
  </section>
{/if}

<style>
  @layer components {
    .about-career {
      row-gap: clamp(2rem, 5vw, 3.5rem);
    }

    .itinerary {
      grid-column: content;
      list-style: none;
      margin: 0;
      padding: 0;

      @media (width >= 64rem) {
        grid-column: col-2 / span 10;
      }
    }

    .stop-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      column-gap: 0.5ch;
      row-gap: 0.25rem;
      margin-block-start: 0.4em;
      font-size: var(--text-sm);
      color: var(--color-ink-soft);

      a,
      .stop-company {
        color: var(--color-ink);
        font-weight: 700;
      }

      a {
        text-decoration: underline;
        text-decoration-thickness: var(--rule-thin);
        text-underline-offset: 0.2em;

        &:hover {
          text-decoration-thickness: 3px;
        }
      }
    }
  }

  @layer utilities {
    .about-career :global(.career-head) {
      grid-column: content;
      padding-block-end: 0.75rem;
      border-block-end: var(--rule-hair) solid var(--color-pencil);
    }

    .about-career :global(.career-title) {
      grid-column: content;

      @media (width >= 64rem) {
        grid-column: col-2 / span 10;
      }
    }

    .about-career :global(.stop) {
      padding-block: clamp(1rem, 2vw, 1.4rem);
      border-block-start: var(--rule-hair) solid var(--color-pencil);
    }

    .about-career :global(.stop:last-child) {
      border-block-end: var(--rule-hair) solid var(--color-pencil);
    }

    .about-career :global(.stop .folio) {
      white-space: nowrap;
    }

    .about-career :global(.stop-now) {
      margin-inline-start: 0.75ch;
      color: var(--color-ink);
      rotate: -2deg;
    }
  }
</style>
