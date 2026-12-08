<script lang="ts">
  import { toFolioDate } from "#lib/components/blog/diary.js";
  import { cx } from "#lib/utils/classNames.js";
  import Image from "#lib/components/media/Image.svelte";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import { useWaypoint } from "#lib/actions/action.waypoint.js";
  import { pluralize } from "#lib/components/home/home-content.js";
  import type { WorkCardEntry } from "#lib/types/content.js";

  /**
   * Selected work as a typographic index: one large title per project.
   * With a mouse, hovering a title shows the project image on an ink sheet
   * over the list, trailing the pointer; the other titles step back.
   * Touch devices get a small thumbnail in every row instead.
   */
  type HomeLatestWorkProps = {
    /** Section id. */
    id?: string;
    compName?: string;
    className?: string;
    entries: WorkCardEntry[];
    total: number;
  };

  const { compName = "HomeLatestWork", className, id, entries, total }: HomeLatestWorkProps = $props();

  const firstTitle = (items?: ({ title?: string } | undefined)[]) =>
    items?.map((item) => item?.title).find((title): title is string => Boolean(title));

  const metaFor = (entry: WorkCardEntry) =>
    [firstTitle(entry.client) ?? firstTitle(entry.workType), toFolioDate(entry.postDate)?.year]
      .filter(Boolean)
      .join(" · ");

  /** A small, stable tilt per project so the sheets never repeat the same angle. */
  const tiltFor = (index: number) => `${[-2.2, 1.6, -1.1, 2.4, -1.8, 1][index % 6]}deg`;

  // ── Pointer-trailing preview ──────────────────────────────────────────
  let list: HTMLDivElement | undefined = $state();
  let preview: HTMLDivElement | undefined = $state();
  /** Index of the project under the mouse, -1 when none. */
  let active = $state(-1);
  /** Preview images are only rendered after the first mouse hover, so they never load on touch. */
  let armed = $state(false);

  const target = { x: 0, y: 0 };
  const position = { x: 0, y: 0 };
  let frame = 0;

  const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  const paint = () => {
    preview?.style.setProperty("translate", `${position.x}px ${position.y}px`);
  };

  const follow = () => {
    const ease = prefersReducedMotion() ? 1 : 0.14;
    position.x += (target.x - position.x) * ease;
    position.y += (target.y - position.y) * ease;
    paint();
    const settled = Math.abs(target.x - position.x) < 0.3 && Math.abs(target.y - position.y) < 0.3;
    frame = settled ? 0 : requestAnimationFrame(follow);
  };

  const track = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || !list) return;
    const rect = list.getBoundingClientRect();
    target.x = event.clientX - rect.left;
    target.y = event.clientY - rect.top;
    if (!frame) frame = requestAnimationFrame(follow);
  };

  const show = (index: number, event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    armed = true;
    if (active === -1) {
      // Appear where the pointer is instead of gliding in from the last spot.
      track(event);
      position.x = target.x;
      position.y = target.y;
      paint();
    }
    active = index;
  };

  const hide = () => {
    active = -1;
  };

  $effect(() => () => cancelAnimationFrame(frame));
</script>

{#if entries.length}
  <section
    class={cx("home-latest-work fluid-grid", className)}
    data-comp={compName}
    {id}
    aria-labelledby="home-latest-work-title"
    use:useWaypoint={{ staggeringDelay: 80 }}
    data-waypoint
  >
    <div class="heading">
      <SectionTitle id="home-latest-work-title" title="Selected work" kicker="Work" size="lg" />
      <a class="chapter-link" href="/work">
        <span class="marker">All {pluralize(total, "project")} <span aria-hidden="true">→</span></span>
      </a>
    </div>

    <div
      class="index-wrap"
      bind:this={list}
      onpointermove={track}
      onpointerleave={hide}
      data-active={active > -1 ? "" : undefined}
      role="presentation"
    >
      <ol class="index">
        {#each entries as entry, index (entry.id)}
          {@const meta = metaFor(entry)}
          <li class="row is-fadeInUp" data-waypoint-target>
            <a class="row-link" href={entry.url} onpointerenter={(event) => show(index, event)}>
              {#if entry.image?.[0]}
                <span class="row-thumb ink-sheet" style:--sheet-tilt={tiltFor(index)} aria-hidden="true">
                  <Image image={entry.image[0]} decorative className="thumb-image" focalPoint={[0.5, 0]} sizes="6rem" />
                </span>
              {/if}
              <span class="row-title"><span class="marker" data-solid>{entry.title}</span></span>
              {#if meta}<span class="row-meta">{meta}</span>{/if}
            </a>
          </li>
        {/each}
      </ol>

      <div class="preview" bind:this={preview} aria-hidden="true">
        {#if armed}
          {#each entries as entry, index (entry.id)}
            {#if entry.image?.[0]}
              <div
                class="preview-sheet ink-sheet"
                data-shown={index === active ? "" : undefined}
                style:--sheet-tilt={tiltFor(index)}
              >
                <Image
                  image={entry.image[0]}
                  decorative
                  className="preview-image"
                  focalPoint={[0.5, 0]}
                  sizes="(min-width: 80rem) 22rem, 26vw"
                />
              </div>
            {/if}
          {/each}
        {/if}
      </div>
    </div>
  </section>
{/if}

<style>
  @layer components {
    .home-latest-work {
      position: relative;
      isolation: isolate;
      /* The isolated group needs its own paper, or marker hovers blend against nothing. */
      background-color: var(--color-paper);
      row-gap: clamp(2.5rem, 5vw, 4.5rem);
      padding-block: clamp(3.5rem, 8vw, 8rem);
      color: var(--color-ink);
    }

    .heading,
    .index-wrap {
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

    .chapter-link {
      display: inline-flex;
      font-size: var(--text-sm);
      font-weight: 800;
      letter-spacing: var(--tracking-wider);
      text-transform: uppercase;
      color: inherit;
      text-decoration: none;
    }

    /* ── Index ─────────────────────────────────────────────────────────── */
    .index-wrap {
      position: relative;
    }

    .index {
      display: grid;
      gap: clamp(0.75rem, 2vw, 1.5rem);
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .row-link {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      align-items: baseline;
      gap: 0.35rem 2rem;
      color: inherit;
      text-decoration: none;
      transition: opacity 250ms var(--ease-out);

      @media (width >= 48rem) {
        grid-template-columns: minmax(0, 1fr) auto;
      }
    }

    .row-title {
      min-inline-size: 0;
      font-family: var(--font-body);
      font-size: var(--text-5xl);
      font-weight: 900;
      line-height: 1;
      letter-spacing: -0.035em;
      text-wrap: balance;
      overflow-wrap: break-word;
    }

    .row-meta {
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
      color: var(--color-ink-soft);
    }

    /* While one project is under the mouse, the others step back. */
    .index-wrap[data-active] .row-link:not(:hover) {
      opacity: 0.28;
    }

    /* ── Touch: a small thumbnail in each row ──────────────────────────── */
    .row-thumb {
      display: none;
    }

    @media (hover: none), (pointer: coarse) {
      .row-link {
        grid-template-columns: 5.5rem minmax(0, 1fr);
        align-items: center;
        column-gap: 1.25rem;
      }

      .row-thumb {
        --sheet-x: 0.4rem;
        --sheet-y: 0.4rem;

        display: block;
        grid-row: 1 / span 2;
      }

      .row-thumb :global(.thumb-image) {
        display: block;
        inline-size: 100%;
        block-size: auto;
        aspect-ratio: 4 / 3;
      }

      .row-title {
        font-size: var(--text-3xl);
      }

      .preview {
        display: none;
      }
    }

    /* ── Mouse: the trailing preview over the titles ──────────────────── */
    .preview {
      position: absolute;
      inset-block-start: 0;
      inset-inline-start: 0;
      z-index: 2;
      display: grid;
      inline-size: clamp(13rem, 22vw, 22rem);
      pointer-events: none;
    }

    .preview-sheet {
      grid-area: 1 / 1;
      /* Up and to the right of the pointer, so it never sits on the cursor. */
      translate: 1.75rem -60%;
      scale: 0.94;
      opacity: 0;
      transition:
        opacity 220ms var(--ease-out),
        scale 320ms var(--ease-out);

      &[data-shown] {
        scale: 1;
        opacity: 1;
      }
    }

    /* Most project images are full-page screenshots: show a fixed 4:3 window
       onto the top of the page, never the whole tower. */
    .preview :global(.preview-image) {
      display: block;
      inline-size: 100%;
      block-size: auto;
      aspect-ratio: 4 / 3;
      filter: grayscale(1) contrast(1.05);
    }

    @media (prefers-reduced-motion: reduce) {
      .row-link,
      .preview-sheet {
        transition: none;
      }
    }
  }
</style>
