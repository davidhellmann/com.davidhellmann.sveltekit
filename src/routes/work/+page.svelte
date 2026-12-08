<script lang="ts">
  import type { PageProps } from "./$types";
  import Seo from "#lib/components/seo/Seo.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import RunningHead from "#lib/components/diary/RunningHead.svelte";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import InkRule from "#lib/components/diary/InkRule.svelte";
  import HandNote from "#lib/components/diary/HandNote.svelte";
  import WorkSketchbook from "#lib/components/illustrations/WorkSketchbook.svelte";
  import WorkIndex from "#lib/components/work/WorkIndex.svelte";
  import WorkPlates from "#lib/components/work/WorkPlates.svelte";
  import { formatPlateNumber } from "#lib/components/work/work-recipe.js";
  import { jp } from "#lib/data/japanese.js";

  let { data }: PageProps = $props();
  let workEntry = $derived(data.workEntry);
  let workEntries = $derived(data.workEntries ?? []);
  let platesCount = $derived(workEntries.filter((entry) => entry?.title && entry?.url).length);

  /** CMS titles use `$` as a manual line break; here they read as one lede sentence. */
  let lede = $derived(
    workEntry?.customTitle
      ?.split("$")
      .map((part) => part.trim())
      .filter(Boolean)
      .join(" ")
  );
</script>

{#if workEntry?.seomatic}
  <Seo seo={workEntry.seomatic} />
{/if}

<RunningHead className="work-running-head span-content" section="Work" jp={jp.titleShort} folio={1} />

<section class="opener span-content" aria-labelledby="work-title">
  <div class="opener-text">
    <SectionTitle tag="h1" id="work-title" title="Work" jp={jp.work} kicker="Chapter 01 — Recipes" size="xl" />
    <InkRule weight="thick" className="opener-rule" />
    {#if lede}
      <p class="opener-lede">{lede}</p>
    {/if}
    {#if workEntry?.description}
      <RichText className="opener-description" html={workEntry.description} />
    {/if}
    <div class="opener-art">
      <WorkSketchbook className="ink-art" />
      <HandNote size="md" arrow="left" className="opener-note">every project, a recipe</HandNote>
    </div>
  </div>

  <WorkIndex className="opener-index" entries={workEntries} />
</section>

{#if platesCount > 0}
  <section class="plates span-content" aria-labelledby="work-plates-title">
    <header class="plates-head">
      <h2 class="plates-title" id="work-plates-title">The plates</h2>
      <p class="plates-count">
        <span class="sr-only">{platesCount} projects, newest first</span>
        <span aria-hidden="true">01 — {formatPlateNumber(platesCount)}</span>
      </p>
    </header>
    <WorkPlates entries={workEntries} prioritizeFirst={true} />
  </section>
{/if}

<style>
  @layer components {
    .opener {
      display: grid;
      gap: clamp(3rem, 6vw, 5rem);

      @media (width >= 64rem) {
        grid-template-columns: repeat(12, minmax(0, 1fr));
        column-gap: var(--col-gap);
        align-items: start;
      }
    }

    .opener-text {
      display: grid;
      gap: clamp(1.25rem, 2.5vw, 2rem);
      align-content: start;

      @media (width >= 64rem) {
        grid-column: 1 / span 6;
        position: sticky;
        inset-block-start: 6.5rem;
      }
    }

    .opener-lede {
      max-inline-size: 22ch;
      font-size: var(--text-3xl);
      font-weight: 800;
      line-height: 1.05;
      letter-spacing: -0.025em;
      text-wrap: balance;
    }

    .opener-art {
      display: flex;
      align-items: center;
      gap: 1rem;
      max-inline-size: 34rem;
      margin-block-start: 0.5rem;
    }

    .plates {
      display: grid;
      gap: clamp(2.5rem, 5vw, 4.5rem);
    }

    .plates-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 1rem;
      padding-block-end: 0.75rem;
      border-block-end: var(--rule-thin) solid var(--color-ink);
    }

    .plates-title {
      margin: 0;
      font-family: var(--font-display);
      font-weight: 900;
      font-size: var(--text-3xl);
      line-height: 0.9;
      text-transform: uppercase;
    }

    .plates-count {
      font-size: var(--text-sm);
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
  }

  @layer utilities {
    :global(.work-running-head) {
      margin-block-start: clamp(1.5rem, 3vw, 3rem);
      padding-block-end: 0.75rem;
      border-block-end: var(--rule-hair) solid var(--color-ink);
    }

    .opener :global(.opener-rule) {
      max-inline-size: 14rem;
    }

    .opener :global(.opener-description) {
      max-inline-size: var(--measure);
      color: var(--color-ink-soft);
    }

    .opener-art :global(.work-sketchbook) {
      flex: 0 1 18rem;
      min-inline-size: 0;
    }

    .opener-art :global(.opener-note) {
      flex: 0 1 10rem;
    }

    .opener :global(.opener-index) {
      @media (width >= 64rem) {
        grid-column: 8 / span 5;
      }
    }
  }
</style>
