<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { AboutEntry } from "#lib/types/content.js";
  import RunningHead from "#lib/components/diary/RunningHead.svelte";
  import TocEntry from "#lib/components/diary/TocEntry.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import { toYear } from "./about-dates.js";

  /** Awards as a short contents list: award ——— year, with the awarding body below. */
  type AwardBlock = NonNullable<NonNullable<AboutEntry["awards"]>[number]>;

  type AboutAwardsProps = {
    compName?: string;
    className?: string;
    html?: string;
    awards?: (AwardBlock | null | undefined)[] | null;
    folio?: number;
  };

  const { compName = "AboutAwards", className, html, awards, folio }: AboutAwardsProps = $props();

  let entries = $derived(
    (awards ?? []).flatMap((block, index) => {
      if (!block || block.__typename !== "block_award_Entry" || !block.award) return [];
      return [
        {
          id: block.id ?? `${block.award}-${index}`,
          award: block.award,
          year: toYear(block.date),
          by: block.company?.[0]?.title ?? undefined,
          href: block.hyperLink?.[0]?.url ?? undefined
        }
      ];
    })
  );
</script>

{#if entries.length || html}
  <section class={cx("about-awards fluid-grid", className)} data-comp={compName} aria-labelledby="about-awards-title">
    <RunningHead className="awards-head" verso section="Awards" {folio} />

    <div class="awards-intro">
      <h2 class="awards-title" id="about-awards-title">Awards</h2>
      {#if html}
        <RichText className="awards-text" {html} />
      {/if}
    </div>

    {#if entries.length}
      <ol class="awards-list">
        {#each entries as entry (entry.id)}
          <TocEntry
            className="award"
            title={entry.award}
            href={entry.href}
            folio={entry.year}
            description={entry.by}
            headingTag="h3"
          />
        {/each}
      </ol>
    {/if}
  </section>
{/if}

<style>
  @layer components {
    .about-awards {
      row-gap: clamp(2rem, 5vw, 3rem);
    }

    .awards-intro {
      grid-column: content;

      @media (width >= 64rem) {
        grid-column: col-1 / span 4;
        grid-row: 2;
      }
    }

    .awards-title {
      font-family: var(--font-display);
      font-weight: 900;
      text-transform: uppercase;
      line-height: 0.86;
      font-size: var(--text-4xl);
      overflow-wrap: anywhere;
      hyphens: manual;
    }

    .awards-list {
      grid-column: content;
      list-style: none;
      margin: 0;
      padding: 0;

      @media (width >= 64rem) {
        grid-column: col-6 / span 7;
        grid-row: 2;
      }
    }
  }

  @layer utilities {
    .about-awards :global(.awards-head) {
      grid-column: content;
      padding-block-end: 0.75rem;
      border-block-end: var(--rule-hair) solid var(--color-pencil);
    }

    .about-awards :global(.awards-text) {
      margin-block-start: 1.25rem;
      max-inline-size: 38ch;
      color: var(--color-ink-soft);
    }

    .about-awards :global(.award) {
      padding-block: 0.9rem;
      border-block-start: var(--rule-hair) solid var(--color-pencil);
    }

    .about-awards :global(.award:last-child) {
      border-block-end: var(--rule-hair) solid var(--color-pencil);
    }
  }
</style>
