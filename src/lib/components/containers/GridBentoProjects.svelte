<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { Project } from "#lib/data/projects.js";
  import Device from "#lib/components/media/Device.svelte";
  import Headline from "#lib/components/text/Headline.svelte";
  import Link from "#lib/components/text/Link.svelte";
  import Category from "#lib/components/text/Category.svelte";
  import { useWaypoint } from "#lib/actions/action.waypoint.js";

  type GridBentoProjectsProps = {
    compName?: string;
    className?: string;
    projects: Project[];
  };

  let { compName = "GridBentoProjects", className, projects }: GridBentoProjectsProps = $props();

  // Per slot, the plugin cards show their device at 135% of the card.
  const wide = "(min-width: 80rem) 60vw, 90vw";
  const small = "(min-width: 80rem) 38vw, (min-width: 48rem) 58vw, 115vw";
  const imageSizes = [wide, "(min-width: 80rem) 27vw, (min-width: 48rem) 40vw, 80vw", wide, small, small];
</script>

<div data-comp={compName} class={cx("bento", className)} use:useWaypoint data-waypoint>
  <div class="bento-grid">
    {#each projects as project, i (project.slug)}
      {@const isFirst = i === 0}
      <!-- eslint-disable svelte/no-navigation-without-resolve -->
      <a
        id={project.slug}
        href={project.url}
        class={cx("bento-card", !isFirst && "is-zoomInUp")}
        data-slot={i % 5}
        data-waypoint-target={isFirst ? undefined : ""}
      >
        <div class="card-content">
          {#if project.label}
            <Category className="bento-category" variant="work" title={project.label} />
          {/if}
          <Headline preset="h4" text={project.title} className="bento-headline" />
          {#if project.text}
            <p class="card-text">{project.text}</p>
          {/if}
        </div>
        <div class="card-stage">
          <Device
            className="bento-device"
            device={project.device}
            image={project.image}
            sizes={imageSizes[i % 5]}
            lazy={!isFirst}
            fetchPriority={isFirst ? "high" : "auto"}
          />
        </div>
        <Link
          className="bento-fake-link"
          href={project.url}
          text="This way!"
          fakeLink={true}
          variant="primary"
          icon="arrow-right-outline"
          iconPosition="right"
        />
      </a>
      <!-- eslint-enable svelte/no-navigation-without-resolve -->
    {/each}
  </div>
</div>

<style>
  @layer components {
    .bento {
      container-type: inline-size;
    }

    /* Five slots: 0 wide, 1 tall, 2 wide, 3 and 4 half as high and stacked beside slot 2. */
    .bento-grid {
      display: grid;
      gap: calc(var(--spacing) * 8);
      color: var(--color-neutral-100);

      @media (width >= 48rem) {
        gap: var(--spacing-fluid);
        grid-template-columns: repeat(2, minmax(0, 1fr));
        grid-auto-flow: dense;
      }

      @media (width >= 80rem) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        grid-auto-rows: max(calc(var(--spacing) * 88), 27cqi);
      }
    }

    .bento-card {
      overflow: clip;
      border-radius: var(--radius-xl);
      display: flex;
      flex-direction: column;
      position: relative;
      scroll-margin-block-start: calc(var(--spacing) * 32);
      background-color: var(--color-neutral-900);
      box-shadow:
        0 0 0 1px color-mix(in oklch, var(--color-neutral-800) 80%, transparent),
        0 20px 25px -5px color-mix(in oklch, var(--color-neutral-700) 20%, transparent),
        0 8px 10px -6px color-mix(in oklch, var(--color-neutral-700) 20%, transparent);
      transition: all var(--default-transition-duration) var(--default-transition-timing-function);

      &:hover {
        translate: 0 calc(var(--spacing) * -0.5);
        box-shadow:
          0 0 0 1px color-mix(in oklch, var(--color-neutral-800) 80%, transparent),
          0 25px 50px -12px color-mix(in oklch, var(--color-neutral-700) 50%, transparent);
      }

      @media (hover: hover) {
        &:hover :global(.bento-fake-link),
        &:focus-visible :global(.bento-fake-link) {
          translate: -50% -50%;
          scale: 1;
          opacity: 1;
        }
      }

      &[data-slot="0"],
      &[data-slot="2"] {
        @media (width >= 48rem) {
          grid-column: span 2;
        }
      }

      &[data-slot="1"] {
        @media (width >= 48rem) {
          grid-row: span 2;
        }
      }

      @media (width >= 80rem) {
        &[data-slot="0"] {
          grid-row: span 2;
        }

        &[data-slot="2"] {
          grid-column: 2 / span 2;
          grid-row: span 2;
        }

        &[data-slot="3"],
        &[data-slot="4"] {
          grid-column: 1;
        }
      }
    }

    .card-content {
      display: flex;
      flex-direction: column;
      padding: calc(var(--spacing) * 8) calc(var(--spacing) * 8) 0;

      @media (width >= 64rem) {
        padding: calc(var(--spacing) * 10) calc(var(--spacing) * 10) 0;
      }
    }

    .card-content :global(.bento-headline) {
      margin-block: calc(var(--spacing) * 6) calc(var(--spacing) * 2);
      font-family: var(--font-sans);
      font-weight: var(--font-weight-medium);
    }

    .card-text {
      font-family: var(--font-mono);
      font-size: var(--text-sm);
      line-height: var(--text-sm--line-height);
      color: var(--color-neutral-400);
      text-wrap: pretty;
      hyphens: manual;
    }

    /* The device keeps its size, the card cuts it off at the bottom. */
    .card-stage {
      flex: 1 0 auto;
      aspect-ratio: 1.6;
      margin-block-start: calc(var(--spacing) * 8);
      padding-inline: calc(var(--spacing) * 6);
      contain: size;

      @media (width >= 80rem) {
        flex: 1;
        aspect-ratio: auto;
      }
    }

    .bento-card[data-slot="1"] .card-stage {
      aspect-ratio: 0.85;

      @media (48rem <= width < 80rem) {
        display: flex;
        align-items: flex-end;
      }

      @media (width >= 80rem) {
        aspect-ratio: auto;
      }
    }

    .bento-card[data-slot="2"] .card-stage {
      aspect-ratio: 1.35;

      @media (width >= 80rem) {
        aspect-ratio: auto;
      }
    }

    /* Devices too short for their stage hang from the bottom edge: the tablet on wide screens, the phone on medium ones. */
    .bento-card[data-slot="0"] .card-stage {
      aspect-ratio: 1.75;

      @media (width >= 80rem) {
        aspect-ratio: auto;
        display: flex;
        align-items: flex-end;
      }
    }

    .bento-card :global(.bento-fake-link) {
      position: absolute;
      inset-inline-start: 50%;
      inset-block-end: 0;
      translate: -50% 50%;
      z-index: 50;
      scale: 0.5;
      opacity: 0;
      transition: all 300ms var(--ease-out);
    }
  }

  @layer utilities {
    /* The status has to be readable here, the default label is only decoration. */
    .card-content :global(.bento-category) {
      color: var(--color-neutral-400);
    }

    .bento-card[data-slot="0"] :global(.bento-device) {
      @media (width >= 80rem) {
        margin-block-end: -5%;
      }
    }

    .bento-card[data-slot="1"] :global(.bento-device) {
      @media (48rem <= width < 80rem) {
        margin-block-end: -12%;
      }
    }

    .bento-card[data-slot="3"] :global(.bento-device),
    .bento-card[data-slot="4"] :global(.bento-device) {
      inline-size: 135%;
    }
  }
</style>
