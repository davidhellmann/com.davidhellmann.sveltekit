<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { WorkEntry } from "#lib/types/content.js";
  import { getRandomItemsFromArray } from "#lib/utils/getRandomItemsFromArray.js";
  import Image from "#lib/components/media/Image.svelte";
  import Headline from "#lib/components/text/Headline.svelte";
  import Link from "#lib/components/text/Link.svelte";
  import Category from "#lib/components/text/Category.svelte";
  import { useWaypoint } from "#lib/actions/action.waypoint.js";
  import { formatDate, toDateTimeString } from "#lib/utils/date.js";
  import type { ComponentProps } from "svelte";

  type Entry = WorkEntry;

  type GridBentoWorkProps = {
    compName?: string;
    className?: string;
    entries: Entry[];
    limit?: number;
    random?: boolean;
    imageFetchPriority?: ComponentProps<typeof Image>["fetchPriority"];
    theme?: "light" | "dark";
    prioritizeFirst?: boolean;
  };

  let {
    compName = "GridBentoWork",
    className,
    entries,
    limit,
    random = false,
    imageFetchPriority = "auto",
    theme = "light",
    prioritizeFirst = false
  }: GridBentoWorkProps = $props();

  const imageSizes = [
    "(min-width: 1024px) 23vw, (min-width: 640px) 35vw, calc(100vw - 5rem)",
    "(min-width: 1024px) 50vw, (min-width: 640px) 35vw, calc(100vw - 5rem)",
    "(min-width: 1024px) 50vw, (min-width: 640px) 35vw, calc(100vw - 5rem)",
    "(min-width: 1024px) 23vw, (min-width: 640px) 35vw, calc(100vw - 5rem)"
  ];

  const finalEntries = $derived(random && limit ? getRandomItemsFromArray(entries, limit) : entries);
</script>

{#if entries}
  <div data-comp={compName} data-theme={theme} class={cx("bento-grid", className)} use:useWaypoint data-waypoint>
    {#each finalEntries as entry, i (entry.id)}
      {@const workType = entry?.workType?.[0]}
      {@const client = entry?.client?.[0]}
      {@const agency = entry?.agency?.[0]}
      {@const postDate = toDateTimeString(entry?.postDate)}
      {@const isLcpCard = prioritizeFirst && i === 0}

      {#if entry?.title && entry?.url}
        <!-- eslint-disable svelte/no-navigation-without-resolve -->
        <a
          href={entry.url}
          class={cx("bento-card stack-10", !isLcpCard && "is-zoomInUp")}
          data-slot={i % 4}
          data-waypoint-target={isLcpCard ? undefined : ""}
        >
          <div class="card-content stack-3">
            {#if workType && "title" in workType && workType.title}
              <Category className="bento-category" variant="work" title={workType.title} />
            {/if}
            <Headline preset="h4" text={entry?.title} className="bento-headline" />

            <div class="card-meta">
              {#if postDate}
                <span>
                  <span class="meta-key">Y.</span>
                  <time datetime={postDate} class="meta-val">
                    {formatDate(postDate, "YYYY")}
                  </time>
                </span>
              {/if}
              {#if client && "title" in client && client.title}
                <span>
                  <span class="meta-key">C.</span>
                  <span class="meta-val">{client.title}</span>
                </span>
              {/if}
              {#if agency && "title" in agency && agency.title}
                <span>
                  <span class="meta-key">A.</span>
                  <span class="meta-val">{agency.title}</span>
                </span>
              {/if}
            </div>
          </div>
          {#if entry?.image}
            {@const layoutIndex = i % imageSizes.length}
            <div class="image-wrapper">
              <Image
                className="bento-image"
                image={entry?.image[0]}
                focalPoint={[0, 0]}
                lazy={!isLcpCard}
                preload={isLcpCard}
                fetchPriority={isLcpCard ? "high" : imageFetchPriority}
                sizes={imageSizes[layoutIndex]}
              />
            </div>
          {/if}
          <Link
            className="bento-fake-link"
            href={entry?.url}
            text="This way!"
            fakeLink={true}
            variant="primary"
            icon="arrow-right-outline"
            iconPosition="right"
          />
        </a>
        <!-- eslint-enable svelte/no-navigation-without-resolve -->
      {/if}
    {/each}
  </div>
{/if}

<style>
  @layer components {
    .bento-grid {
      display: grid;
      gap: calc(var(--spacing) * 8);

      @media (width >= 40rem) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      @media (width >= 48rem) {
        gap: var(--spacing-fluid);
      }

      @media (width >= 64rem) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        grid-template-rows: repeat(4, minmax(0, 1fr));
      }

      &[data-theme="light"] {
        color: var(--color-neutral-500);

        & .bento-card {
          background-color: var(--color-neutral-100);
          box-shadow:
            0 0 0 1px color-mix(in oklch, var(--color-black) 30%, transparent),
            0 20px 25px -5px color-mix(in oklch, var(--color-neutral-700) 20%, transparent),
            0 8px 10px -6px color-mix(in oklch, var(--color-neutral-700) 20%, transparent);

          &:hover {
            box-shadow:
              0 0 0 1px color-mix(in oklch, var(--color-black) 30%, transparent),
              0 25px 50px -12px color-mix(in oklch, var(--color-neutral-700) 50%, transparent);
          }
        }
      }

      &[data-theme="dark"] {
        color: var(--color-neutral-100);

        & .bento-card {
          background-color: var(--color-neutral-900);
          box-shadow:
            0 0 0 1px color-mix(in oklch, var(--color-neutral-800) 80%, transparent),
            0 20px 25px -5px color-mix(in oklch, var(--color-neutral-700) 20%, transparent),
            0 8px 10px -6px color-mix(in oklch, var(--color-neutral-700) 20%, transparent);

          &:hover {
            box-shadow:
              0 0 0 1px color-mix(in oklch, var(--color-neutral-800) 80%, transparent),
              0 25px 50px -12px color-mix(in oklch, var(--color-neutral-700) 50%, transparent);
          }
        }
      }
    }

    .bento-card {
      overflow: clip;
      border-radius: var(--radius-xl);
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      position: relative;
      transition: all var(--default-transition-duration) var(--default-transition-timing-function);

      &:hover {
        translate: 0 calc(var(--spacing) * -0.5);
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
      &[data-slot="3"] {
        grid-column: span 1 / span 1;

        @media (width >= 64rem) {
          grid-row: span 2 / span 2;
        }
      }

      &[data-slot="1"],
      &[data-slot="2"] {
        @media (width >= 64rem) {
          grid-column: span 2 / span 2;
          grid-row: span 2 / span 2;
        }
      }

      & .image-wrapper {
        padding-block-end: 0;
        padding-inline: calc(var(--spacing) * 6);
      }

      & :global(.bento-image) {
        border-end-start-radius: 0;
        border-end-end-radius: 0;
      }

      &[data-slot="0"] {
        @media (width >= 64rem) {
          & .image-wrapper {
            padding-block-end: 0;
            padding-inline-start: calc(var(--spacing) * 6);
            padding-inline-end: 0;
          }

          & :global(.bento-image) {
            border-start-end-radius: 0;
          }
        }
      }

      &[data-slot="3"] {
        @media (width >= 64rem) {
          & .image-wrapper {
            padding-block-end: 0;
            padding-inline-end: calc(var(--spacing) * 6);
            padding-inline-start: 0;
          }

          & :global(.bento-image) {
            border-start-start-radius: 0;
          }
        }
      }
    }

    .card-content {
      display: flex;
      flex-direction: column;
      padding-inline: calc(var(--spacing) * 10);
      padding-block-start: calc(var(--spacing) * 10);
    }

    .card-content :global(.bento-category) {
      margin-block-end: calc(var(--spacing) * 3);
    }

    .card-content :global(.bento-headline) {
      font-family: var(--font-sans);
      font-weight: var(--font-weight-medium);
    }

    .card-meta {
      font-family: var(--font-mono);
      font-size: var(--text-xs);
      line-height: var(--text-xs--line-height);
      display: flex;
      flex-direction: column;
    }

    .meta-key {
      color: var(--color-neutral-400);
    }

    .meta-val {
      font-weight: var(--font-weight-medium);
      text-transform: uppercase;
      letter-spacing: var(--tracking-wider);
      color: var(--color-neutral-600);
    }

    .image-wrapper {
      inline-size: 100%;
      block-size: 100%;
      padding-block-end: calc(var(--spacing) * 3);
      padding-inline: calc(var(--spacing) * 3);
    }

    .image-wrapper :global(.bento-image) {
      inline-size: 100%;
      block-size: 100%;
      aspect-ratio: 3 / 1.8;
      box-shadow:
        0 0 0 1px color-mix(in oklch, var(--color-neutral-600) 20%, transparent),
        var(--shadow-xl);
      border-radius: var(--radius-lg);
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
</style>
