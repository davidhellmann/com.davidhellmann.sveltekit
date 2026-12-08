<script lang="ts">
  import { toFolioDate } from "#lib/components/blog/diary.js";
  import { cx } from "#lib/utils/classNames.js";
  import Image from "#lib/components/media/Image.svelte";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import { useWaypoint } from "#lib/actions/action.waypoint.js";
  import { getExifData } from "#lib/utils/getExifData.js";
  import { jp } from "#lib/data/japanese.js";
  import { pluralize } from "#lib/components/home/home-content.js";
  import type { PhotoCardEntry } from "#lib/types/content.js";

  /** Latest photo sets as book plates on white with handwritten captions (colour kept: it is photography). */
  type HomeLatestPhotosProps = {
    compName?: string;
    className?: string;
    entries: PhotoCardEntry[];
    total: number;
  };

  const { compName = "HomeLatestPhotos", className, entries, total }: HomeLatestPhotosProps = $props();

  let plates = $derived(
    entries
      .filter((entry) => entry.image?.[0] && entry.url)
      .slice(0, 3)
      .map((entry) => ({
        entry,
        image: entry.image?.[0],
        camera: getExifData(entry.image ?? []).cameras?.[0]
      }))
  );

  const plateSizes = [
    "(min-width: 64rem) 36vw, 100vw",
    "(min-width: 64rem) 46vw, 50vw",
    "(min-width: 64rem) 22vw, 50vw"
  ];
</script>

{#if plates.length}
  <section
    class={cx("home-latest-photos fluid-grid", className)}
    data-comp={compName}
    aria-labelledby="home-latest-photos-title"
    use:useWaypoint={{ staggeringDelay: 120 }}
    data-waypoint
  >
    <div class="heading">
      <SectionTitle
        watermark="section"
        id="home-latest-photos-title"
        title="Latest photos"
        jp={jp.photoSet}
        kicker="Photography"
        size="lg"
      />
      <a class="chapter-link" href="/photos">
        All {pluralize(total, "photo set")} <span aria-hidden="true">→</span>
      </a>
    </div>

    <ol class="plates" data-count={plates.length}>
      {#each plates as plate, i (plate.entry.id)}
        <li class="plate is-fadeInUp" data-waypoint-target data-plate={i + 1}>
          <a class="plate-link" href={plate.entry.url}>
            <figure class="plate-figure">
              <div class="plate-media">
                <span class="plate-ink" aria-hidden="true"></span>
                <Image className="plate-image" image={plate.image} sizes={plateSizes[i]} />
              </div>
              <figcaption class="plate-caption">
                <span class="caption-text">
                  <span class="caption-title">{plate.entry.title}</span>
                  {#if toFolioDate(plate.entry.postDate) || plate.camera}
                    <span class="caption-meta">
                      {[toFolioDate(plate.entry.postDate)?.long, plate.camera].filter(Boolean).join(" · ")}
                    </span>
                  {/if}
                </span>
              </figcaption>
            </figure>
          </a>
        </li>
      {/each}
    </ol>
  </section>
{/if}

<style>
  @layer components {
    .home-latest-photos {
      position: relative;
      isolation: isolate;
      row-gap: clamp(2rem, 4vw, 3.5rem);
      padding-block: clamp(3rem, 7vw, 7rem) clamp(4rem, 9vw, 9rem);
      color: var(--color-ink);
    }

    .heading,
    .plates {
      grid-column: content;
      min-inline-size: 0;
    }

    .heading {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 1.25rem 2rem;
    }

    .plates {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: clamp(1.5rem, 3vw, 3rem) var(--col-gap);
      align-items: start;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .plate[data-plate="1"] {
      grid-column: 1 / -1;
    }

    .plate-link {
      display: block;
      color: inherit;
      text-decoration: none;

      &:hover .caption-title {
        text-decoration: underline;
        text-decoration-thickness: 1.5px;
        text-underline-offset: 0.18em;
      }
    }

    .plate-figure {
      display: grid;
      gap: 0.75rem;
      margin: 0;
    }

    /* A tilted black sheet behind each photo, its edges slightly uneven like
       the nav marker; each plate sits on it at a different angle. */
    .plate-media {
      position: relative;
      isolation: isolate;
    }

    .plate-ink {
      position: absolute;
      inset: 0;
      z-index: -1;
      translate: 0.85rem 0.85rem;
      rotate: -1.6deg;
      background-color: var(--color-ink);
      clip-path: polygon(0 1.5%, 38% 0, 100% 1%, 99.2% 52%, 100% 98.5%, 61% 100%, 0.6% 99%, 0 47%);
      pointer-events: none;
    }

    .plate[data-plate="2"] .plate-ink {
      translate: -0.85rem 0.85rem;
      rotate: 1.3deg;
    }

    .plate[data-plate="3"] .plate-ink {
      translate: 0.7rem 0.7rem;
      rotate: -0.9deg;
    }

    .plate-caption {
      display: flex;
      margin-block-start: 0.75rem;
      font-size: var(--text-base);
      line-height: var(--leading-snug);
    }

    .caption-text {
      display: grid;
      gap: 0.15rem;
      min-inline-size: 0;
    }

    .caption-title {
      font-weight: 700;
      overflow-wrap: break-word;
    }

    .caption-meta {
      font-size: var(--text-sm);
      font-weight: 600;
      color: var(--color-ink-soft);
    }

    .chapter-link {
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

    /* Wide: three plates of different sizes, hung at different heights. */
    @media (width >= 64rem) {
      .plates {
        grid-template-columns: repeat(12, minmax(0, 1fr));
      }

      .plate[data-plate="1"] {
        grid-column: 1 / span 5;
        grid-row: 1 / span 2;
      }

      .plate[data-plate="2"] {
        grid-column: 7 / span 6;
        grid-row: 1;
        margin-block-start: clamp(3rem, 7vw, 7rem);
      }

      .plate[data-plate="3"] {
        grid-column: 7 / span 3;
        grid-row: 2;
      }
    }
  }

  @layer utilities {
    .home-latest-photos :global(.plate-image) {
      display: block;
      block-size: auto;
      aspect-ratio: 4 / 5;
    }

    .home-latest-photos :global(.plate[data-plate="1"] .plate-image) {
      aspect-ratio: 4 / 3;

      @media (width >= 64rem) {
        aspect-ratio: 4 / 5;
      }
    }

    @media (width >= 64rem) {
      .home-latest-photos :global(.plate[data-plate="2"] .plate-image) {
        aspect-ratio: 3 / 2;
      }
    }
  }
</style>
