<script lang="ts">
  import { toFolioDate } from "#lib/components/blog/diary.js";
  import { cx } from "#lib/utils/classNames.js";
  import Image from "#lib/components/media/Image.svelte";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import { useWaypoint } from "#lib/actions/action.waypoint.js";
  import { jp } from "#lib/data/japanese.js";
  import { pluralize } from "#lib/components/home/home-content.js";
  import type { WorkCardEntry } from "#lib/types/content.js";

  /** Latest project as a feature (image + text), the next three in a quiet row below. */
  type HomeLatestWorkProps = {
    compName?: string;
    className?: string;
    entries: WorkCardEntry[];
    total: number;
  };

  const { compName = "HomeLatestWork", className, entries, total }: HomeLatestWorkProps = $props();

  let featured = $derived(entries[0]);
  let more = $derived(entries.slice(1, 4));

  const firstTitle = (items?: ({ title?: string } | undefined)[]) =>
    items?.map((item) => item?.title).find((title): title is string => Boolean(title));

  /** One quiet line instead of a meta grid: client · type · year. */
  let meta = $derived(
    featured
      ? [firstTitle(featured.client), firstTitle(featured.workType), toFolioDate(featured.postDate)?.year]
          .filter(Boolean)
          .join(" · ")
      : ""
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
    <div class="heading">
      <SectionTitle
        watermark="section"
        id="home-latest-work-title"
        title="Latest project"
        jp={jp.work}
        kicker="Work"
        size="lg"
      />
      <a class="chapter-link" href="/work">
        All {pluralize(total, "project")} <span aria-hidden="true">→</span>
      </a>
    </div>

    <div class="plate is-fadeInUp" data-waypoint-target>
      {#if featured.image?.[0]}
        <a class="plate-link" href={featured.url} tabindex="-1" aria-hidden="true">
          <Image className="plate-image" image={featured.image[0]} decorative sizes="(min-width: 64rem) 55vw, 100vw" />
        </a>
      {/if}
    </div>

    <div class="feature">
      <h3 class="feature-title">
        <a class="feature-title-link" href={featured.url}>{featured.title}</a>
      </h3>
      {#if meta}<p class="feature-meta">{meta}</p>{/if}
      {#if featured.descriptionPlain}
        <p class="feature-description">{featured.descriptionPlain}</p>
      {/if}
      <a class="feature-cta" href={featured.url}>
        View the project<span class="sr-only">: {featured.title}</span>
        <span aria-hidden="true">→</span>
      </a>
    </div>

    {#if more.length}
      <div class="more">
        <h3 class="more-title">More projects</h3>
        <ul class="more-list">
          {#each more as entry (entry.id)}
            <li class="more-item">
              <a class="more-link" href={entry.url}>{entry.title}</a>
              <p class="more-meta">
                {[firstTitle(entry.client) ?? firstTitle(entry.workType), toFolioDate(entry.postDate)?.year]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </li>
          {/each}
        </ul>
      </div>
    {/if}
  </section>
{/if}

<style>
  @layer components {
    .home-latest-work {
      position: relative;
      isolation: isolate;
      row-gap: clamp(2rem, 4.5vw, 4rem);
      padding-block: clamp(3.5rem, 8vw, 8rem);
      color: var(--color-ink);
    }

    .heading,
    .plate,
    .feature,
    .more {
      grid-column: content;
      min-inline-size: 0;
    }

    .heading {
      display: flex;
      flex-wrap: wrap;
      align-items: end;
      justify-content: space-between;
      gap: 1.5rem 2rem;
    }

    .plate-link {
      display: block;
      overflow: hidden;
    }

    .feature {
      display: grid;
      gap: clamp(1rem, 2vw, 1.5rem);
      align-content: center;
      justify-items: start;
    }

    .feature-title {
      font-family: var(--font-body);
      font-size: var(--text-3xl);
      font-weight: 900;
      line-height: 1;
      letter-spacing: -0.03em;
      text-wrap: balance;
    }

    .feature-title-link,
    .more-link {
      color: inherit;
      text-decoration: none;
      background: linear-gradient(currentColor 0 0) 0 100% / 0 3px no-repeat;
      transition: background-size 300ms var(--ease-out);

      &:is(:hover, :focus-visible) {
        background-size: 100% 3px;
      }
    }

    .feature-meta,
    .more-meta {
      font-size: var(--text-sm);
      font-weight: 600;
      color: var(--color-ink-soft);
    }

    .feature-description {
      max-inline-size: var(--measure);
      font-size: var(--text-base);
      line-height: var(--leading-relaxed);
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 5;
      line-clamp: 5;
      overflow: hidden;
    }

    .feature-cta,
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

    .more {
      display: grid;
      gap: 1.25rem;
      padding-block-start: clamp(1rem, 3vw, 2.5rem);
    }

    .more-title {
      font-size: var(--text-xs);
      font-weight: 800;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
    }

    .more-list {
      display: grid;
      gap: 1.5rem var(--col-gap);
      margin: 0;
      padding: 0;
      list-style: none;

      @media (width >= 48rem) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }

    .more-item {
      display: grid;
      gap: 0.35rem;
      align-content: start;
    }

    .more-link {
      justify-self: start;
      font-size: var(--text-xl);
      font-weight: 800;
      line-height: 1.1;
      letter-spacing: -0.015em;
      text-wrap: balance;
    }

    @media (width >= 64rem) {
      .plate {
        grid-column: col-1 / span 7;
      }

      .feature {
        grid-column: col-9 / span 4;
      }
    }
  }

  @layer utilities {
    .home-latest-work :global(.plate-image) {
      display: block;
      aspect-ratio: 4 / 3;
      block-size: auto;
      filter: grayscale(1) contrast(1.05);
      transition: filter 400ms var(--ease-out);
    }

    .home-latest-work:has(:is(.plate-link, .feature-title-link, .feature-cta):is(:hover, :focus-visible))
      :global(.plate-image) {
      filter: none;
    }

    @media (prefers-reduced-motion: reduce) {
      .home-latest-work :global(.plate-image) {
        transition: none;
      }
    }
  }
</style>
