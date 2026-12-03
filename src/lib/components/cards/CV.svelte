<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import Headline from "#lib/components/text/Headline.svelte";
  import PlainText from "#lib/components/text/PlainText.svelte";
  import Time from "#lib/components/text/Time.svelte";
  import InlineSvg from "#lib/components/media/InlineSvg.svelte";

  type CardCVProps = {
    compName?: string;
    className?: string;
    position: string;
    dateStart: unknown;
    dateEnd?: unknown;
    currentPosition: boolean;
    company?: string;
    companyUrl?: string;
    location?: string;
    logoSvgCode?: string;
  };

  let {
    compName = "CardCV",
    className,
    position,
    dateStart,
    dateEnd,
    currentPosition,
    company,
    companyUrl,
    location,
    logoSvgCode
  }: CardCVProps = $props();
</script>

{#if position && logoSvgCode}
  <div class={cx("card-cv", className)} data-comp={compName} data-waypoint-target>
    <InlineSvg className="cv-logo" svgCode={logoSvgCode} />

    <div class="content">
      <Headline preset="h2" className="cv-headline" text={position} />
      <div class="meta">
        <div class="dates">
          <Time timestamp={dateStart} format="MM/YYYY" icon={false} />
          {#if dateEnd && !currentPosition}
            &mdash; <Time timestamp={dateEnd} format="MM/YYYY" icon={false} />
          {/if}

          {#if currentPosition}
            &mdash; <Time text="Present" icon={false} />
          {/if}
        </div>

        {#if location}
          / <PlainText className="cv-location" text={location} />
        {/if}

        {#if company && companyUrl}
          / <a class="cv-link" title={company} href={companyUrl}>{companyUrl}</a>
        {/if}
      </div>
    </div>
  </div>
{/if}

<style>
  @layer components {
    .card-cv {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: calc(var(--spacing) * 12);
      gap: calc(var(--spacing) * 12);
      border-radius: var(--radius-2xl);
      color: var(--color-neutral-50);
      background-color: var(--color-neutral-950);

      @media (width >= 48rem) {
        flex-direction: row;
        align-items: flex-start;
      }

      @media (width >= 64rem) {
        padding: var(--spacing-fluid);
        gap: var(--spacing-fluid);
      }

      &:hover {
        background-color: var(--color-neutral-50);
        color: var(--color-neutral-950);

        & :global(.cv-logo) {
          color: var(--color-neutral-50);
          background-color: var(--color-neutral-950);
        }

        & :global(.cv-headline),
        & .meta,
        & .cv-link {
          color: var(--color-neutral-950);
        }
      }
    }

    .card-cv :global(.cv-logo) {
      inline-size: calc(var(--spacing) * 32);
      block-size: calc(var(--spacing) * 32);
      aspect-ratio: 1 / 1;
      background-color: var(--color-neutral-50);
      color: var(--color-neutral-950);
      padding-inline: calc(var(--spacing) * 4);
      display: flex;
      align-items: center;
      border-radius: var(--radius-xl);
      flex-shrink: 0;
      transition: all var(--default-transition-duration) var(--default-transition-timing-function);
    }

    .content {
      display: flex;
      flex-direction: column;
      text-align: center;
      row-gap: calc(var(--spacing) * 4);

      @media (width >= 48rem) {
        row-gap: 0;
        text-align: start;
      }
    }

    .meta {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      justify-content: center;
      column-gap: calc(var(--spacing) * 4);
      color: var(--color-neon-green);

      @media (width >= 48rem) {
        justify-content: flex-start;
      }
    }

    .dates {
      display: flex;
      gap: 1ch;
    }

    .card-cv :global(.cv-location) {
      font-family: var(--font-mono);
      font-size: var(--text-sm);
      line-height: var(--text-sm--line-height);
    }

    .cv-link {
      color: var(--color-neon-green);
      text-decoration: underline;
      font-family: var(--font-mono);
      font-size: var(--text-sm);
      line-height: var(--text-sm--line-height);
    }
  }
</style>
