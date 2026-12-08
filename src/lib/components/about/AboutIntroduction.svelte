<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import { jp } from "#lib/data/japanese.js";
  import RunningHead from "#lib/components/diary/RunningHead.svelte";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import RichText from "#lib/components/text/RichText.svelte";

  /** The book's introduction page: running head, title, and copy set in two columns. */
  type AboutIntroductionProps = {
    compName?: string;
    className?: string;
    html: string;
    title?: string;
    folio?: number;
  };

  const {
    compName = "AboutIntroduction",
    className,
    html,
    title = "Introduction",
    folio
  }: AboutIntroductionProps = $props();
</script>

<section class={cx("about-intro fluid-grid", className)} data-comp={compName} aria-labelledby="about-intro-title">
  <RunningHead className="intro-head" section="About" jp={jp.titleShort} {folio} />
  <SectionTitle className="intro-title" id="about-intro-title" {title} jp={jp.hello} size="lg" />
  <RichText className="intro-columns" {html} />
</section>

<style>
  @layer components {
    .about-intro {
      row-gap: clamp(2rem, 5vw, 4rem);
    }
  }

  @layer utilities {
    .about-intro :global(.intro-head) {
      grid-column: content;
      padding-block-end: 0.75rem;
      border-block-end: var(--rule-hair) solid var(--color-pencil);
    }

    .about-intro :global(.intro-title) {
      grid-column: content;

      @media (width >= 64rem) {
        grid-column: col-2 / span 10;
      }
    }

    /* Book columns: one on phones, two once each column can hold ~22rem. */
    .about-intro :global(.intro-columns) {
      grid-column: content;
      columns: 2 22rem;
      column-gap: calc(var(--col-gap) * 2);
      column-rule: var(--rule-hair) solid var(--color-pencil);
      orphans: 3;
      widows: 3;

      @media (width >= 64rem) {
        grid-column: col-2 / span 10;
      }
    }

    .about-intro :global(.intro-columns > :first-child) {
      margin-block-start: 0;
    }

    .about-intro :global(.intro-columns > p:first-of-type::first-letter) {
      float: inline-start;
      font-family: var(--font-display);
      font-weight: 900;
      text-transform: uppercase;
      font-size: 3.6em;
      line-height: 0.8;
      margin-block-start: 0.08em;
      margin-inline-end: 0.08em;
    }
  }
</style>
