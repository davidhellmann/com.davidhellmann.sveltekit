<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { WorkEntry } from "#lib/types/content.js";
  import Image from "#lib/components/media/Image.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import RunningHead from "#lib/components/diary/RunningHead.svelte";
  import PageBand from "#lib/components/diary/PageBand.svelte";
  import WorkSketchbook from "#lib/components/illustrations/WorkSketchbook.svelte";
  import {
    getLinkHost,
    getWorkAreas,
    getWorkMeta,
    getWorkPalette,
    toPlainText,
    type WorkMetaItem
  } from "#lib/components/work/work-meta.js";
  import { jp } from "#lib/data/japanese.js";

  /**
   * Work single spread: running head, meta row, the hero image, title,
   * Role (役割: work areas, palette, live link) and Process (工程).
   */
  type HeroWorkProps = {
    compName?: string;
    className?: string;
    entry: WorkEntry;
  };

  const { compName = "HeroWork", className, entry }: HeroWorkProps = $props();

  const titleLines = $derived(
    (entry.customTitle || entry.title || "")
      .split("$")
      .map((line) => line.trim())
      .filter(Boolean)
  );
  const heroImage = $derived(entry.image?.[0]);

  const meta = $derived<WorkMetaItem[]>(getWorkMeta(entry));

  const areas = $derived(getWorkAreas(entry));
  const palette = $derived(getWorkPalette(entry));
  const link = $derived(entry.projectLink?.find((item) => item?.url && !item.isEmpty));
  const linkHost = $derived(getLinkHost(link?.url));
  const hasDetails = $derived(areas.length > 0 || palette.length > 0 || Boolean(link?.url));

  /** projectDescription is the long write-up; description is then the short intro. */
  const process = $derived(entry.projectDescription || entry.description || undefined);
  const lede = $derived(entry.projectDescription ? entry.descriptionPlain?.trim() || undefined : undefined);
  const clientWords = $derived(toPlainText(entry.clientWords));
  const client = $derived(entry.client?.[0]?.title);
</script>

<article
  class={cx("project span-full page-warm fluid-grid", className)}
  data-comp={compName}
  aria-labelledby="project-title"
>
  <PageBand className="project-band">
    <RunningHead className="project-running-head span-content" section="Work" jp={jp.titleShort} />

    {#if meta.length > 0}
      <dl class="project-meta span-content">
        {#each meta as item (item.label)}
          <div class="meta-item">
            <dt>{item.label}</dt>
            <dd>
              {#if item.datetime}<time datetime={item.datetime}>{item.value}</time>{:else}{item.value}{/if}
            </dd>
          </div>
        {/each}
      </dl>
    {/if}

    <div class="project-spread span-content">
      <figure class="project-plate">
        <div class="plate-frame">
          {#if heroImage}
            <Image
              className="plate-image"
              image={heroImage}
              focalPoint={[0.5, 0]}
              lazy={false}
              preload={true}
              fetchPriority="high"
              sizes="(min-width: 64rem) 40vw, 100vw"
            />
          {:else}
            <div class="plate-empty"><WorkSketchbook className="ink-art" /></div>
          {/if}
        </div>
      </figure>

      <div class="project-head">
        <h1 class="project-title" id="project-title">
          {#each titleLines as line, index (`${line}-${index}`)}
            {#if index > 0}<br />{/if}{line}
          {/each}
        </h1>
        {#if lede}
          <p class="project-lede">{lede}</p>
        {/if}
      </div>
    </div>
  </PageBand>

  {#if hasDetails || process}
    <div class="project-columns span-content" data-has-details={hasDetails ? "" : undefined}>
      {#if hasDetails}
        <section class="details" aria-labelledby="details-title">
          <h2 class="column-title" id="details-title">
            <span>Role</span>
            <span class="column-jp" lang="ja" aria-hidden="true">{jp.role}</span>
          </h2>

          {#if areas.length > 0}
            <ul class="area-list">
              {#each areas as area (area)}
                <li>{area}</li>
              {/each}
            </ul>
          {/if}

          {#if palette.length > 0}
            <h3 class="detail-subtitle">Palette</h3>
            <ul class="palette">
              {#each palette as colour (colour)}
                <li>
                  <span class="swatch" style:background-color={colour} aria-hidden="true"></span>
                  <span class="hex">{colour}</span>
                </li>
              {/each}
            </ul>
          {/if}

          {#if link?.url}
            <p class="live-link">
              <span class="live-label">Live at</span>
              <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
              <a href={link.url} target="_blank" rel="noopener noreferrer">
                {link.linkText || link.text || linkHost}<span class="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          {/if}
        </section>
      {/if}

      {#if process}
        <section class="process" aria-labelledby="process-title">
          <h2 class="column-title" id="process-title">
            <span>Process</span>
            <span class="column-jp" lang="ja" aria-hidden="true">{jp.process}</span>
          </h2>
          <RichText className="process-text" html={process} />
        </section>
      {/if}
    </div>
  {/if}

  {#if clientWords}
    <figure class="project-quote">
      <blockquote>
        <p>“{clientWords}”</p>
      </blockquote>
      {#if client}<figcaption>— in the words of {client}</figcaption>{/if}
    </figure>
  {/if}
</article>

<style>
  @layer components {
    .project {
      row-gap: clamp(2.5rem, 5vw, 4.5rem);
      padding-block: 0 clamp(3.5rem, 7vw, 6.5rem);
      color: var(--color-ink);
    }

    /* Meta row: client · agency · category · year. */
    .project-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 0.25rem clamp(1.5rem, 3vw, 2.75rem);
      margin: 0;
      padding-block-end: 0.7rem;
      border-block-end: var(--rule-hair) solid var(--color-ink);
    }

    .meta-item {
      display: flex;
      align-items: baseline;
      gap: 0.5rem;

      & dt {
        font-size: var(--text-xs);
        font-weight: 600;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: var(--color-ink-soft);
      }

      & dd {
        margin: 0;
        font-size: var(--text-sm);
        font-weight: 800;
        font-variant-numeric: tabular-nums;
      }
    }

    .project-spread {
      display: grid;
      gap: clamp(2rem, 4vw, 3.5rem);

      @media (width >= 64rem) {
        grid-template-columns: repeat(12, minmax(0, 1fr));
        column-gap: var(--col-gap);
        align-items: start;
      }
    }

    .project-plate {
      display: grid;
      gap: 0.75rem;
      margin: 0;

      @media (width >= 64rem) {
        grid-column: 1 / span 5;
      }
    }

    .plate-frame {
      aspect-ratio: 4 / 5;
      overflow: clip;
      background-color: var(--color-paper);

      @media (width < 48rem) {
        aspect-ratio: 4 / 3;
      }
    }

    .plate-frame :global(.plate-image) {
      display: block;
      inline-size: 100%;
      block-size: 100%;
    }

    .plate-empty {
      display: grid;
      place-items: center;
      block-size: 100%;
      padding: 14%;
    }

    .project-head {
      display: grid;
      gap: clamp(1.25rem, 2.5vw, 2rem);
      align-content: end;
      align-self: stretch;
      min-inline-size: 0;

      @media (width >= 64rem) {
        grid-column: 7 / span 6;
      }
    }

    .project-title {
      margin: 0;
      font-family: var(--font-body);
      font-size: var(--text-6xl);
      font-weight: 900;
      line-height: 0.92;
      letter-spacing: -0.045em;
      text-transform: lowercase;
      overflow-wrap: anywhere;
      hyphens: manual;
      text-wrap: balance;
    }

    .project-lede {
      max-inline-size: var(--measure);
      font-size: var(--text-lg);
      font-weight: 600;
      line-height: 1.45;
    }

    .project-columns {
      display: grid;
      gap: clamp(2rem, 4vw, 3rem);

      /* Role beside process once there is room; process alone takes the wide column. */
      @media (width >= 40rem) and (width < 64rem) {
        &[data-has-details] {
          grid-template-columns: minmax(11rem, 1fr) minmax(0, 2fr);
        }
      }

      @media (width >= 64rem) {
        grid-template-columns: repeat(12, minmax(0, 1fr));
        column-gap: var(--col-gap);

        & > .details {
          grid-column: 1 / span 4;
        }

        & > .process {
          grid-column: 6 / span 7;
        }
      }
    }

    .column-title {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 0.75rem;
      margin: 0 0 1rem;
      padding-block-end: 0.5rem;
      border-block-end: var(--rule-thin) solid var(--color-ink);
      font-family: var(--font-body);
      font-size: var(--text-xs);
      font-weight: 800;
      letter-spacing: 0.14em;
      text-transform: uppercase;
    }

    .column-jp {
      font-size: var(--text-sm);
      font-weight: 400;
      letter-spacing: 0.25em;
      margin-inline-end: -0.25em;
    }

    .area-list {
      display: grid;
      gap: 0.6rem;
      margin: 0;
      padding: 0;
      list-style: none;

      & li {
        display: flex;
        align-items: baseline;
        font-size: var(--text-sm);
        font-weight: 700;
        line-height: 1.3;
      }
    }

    .detail-subtitle {
      margin: 1.5rem 0 0.75rem;
      font-family: var(--font-body);
      font-size: var(--text-xs);
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--color-ink-soft);
    }

    .palette {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(6.5rem, 1fr));
      gap: 0.5rem 1rem;
      margin: 0;
      padding: 0;
      list-style: none;

      & li {
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }
    }

    .swatch {
      flex: none;
      inline-size: 1.1rem;
      block-size: 1.1rem;
      border: var(--rule-hair) solid var(--color-ink);
    }

    .hex {
      font-family: var(--font-mono);
      font-size: var(--text-xs);
      font-weight: 500;
    }

    .live-link {
      display: grid;
      gap: 0.2rem;
      margin-block-start: 1.5rem;
      font-size: var(--text-sm);

      & a {
        font-weight: 800;
        color: inherit;
        text-decoration: underline;
        text-decoration-thickness: 1.5px;
        text-underline-offset: 0.18em;
        overflow-wrap: anywhere;
      }

      & a:hover {
        text-decoration-thickness: 3px;
      }
    }

    .live-label {
      font-family: var(--font-hand);
      font-size: var(--text-base);
    }

    /* Handwritten client quote, like the book's pull quotes. */
    .project-quote {
      display: grid;
      gap: 0.75rem;
      margin: 0;
      padding-block-start: clamp(1.5rem, 3vw, 2.5rem);
      border-block-start: var(--rule-hair) solid var(--color-ink);
      grid-column: content;

      @media (width >= 64rem) {
        grid-column: col-3 / span 8;
      }

      & blockquote {
        margin: 0;
      }

      & p {
        font-family: var(--font-hand);
        font-size: var(--text-3xl);
        line-height: 1.25;
        text-wrap: pretty;
      }

      & figcaption {
        font-size: var(--text-xs);
        font-weight: 700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
      }
    }
  }

  @layer utilities {
    .project :global(.process-text) {
      max-inline-size: var(--measure);
    }
  }
</style>
