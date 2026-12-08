<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { WorkEntry } from "#lib/types/content.js";
  import Image from "#lib/components/media/Image.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import RunningHead from "#lib/components/diary/RunningHead.svelte";
  import NumberDot from "#lib/components/diary/NumberDot.svelte";
  import InkRule from "#lib/components/diary/InkRule.svelte";
  import WorkSketchbook from "#lib/components/illustrations/WorkSketchbook.svelte";
  import { resolveWorkMediaGroups } from "#lib/components/sections/work-media.js";
  import {
    formatPlateNumber,
    getLinkHost,
    getWorkAreas,
    getWorkMeta,
    getWorkPalette,
    getWorkYear,
    toPlainText,
    type WorkMetaItem
  } from "#lib/components/work/work-recipe.js";
  import { jp } from "#lib/data/japanese.js";

  /**
   * Work single as a cookbook recipe spread: running head, meta row, the hero
   * image as the plate, title, Ingredients (材料) and Preparation (工程).
   */
  type HeroWorkProps = {
    compName?: string;
    className?: string;
    entry: WorkEntry;
    plate?: { number: number; total: number };
  };

  const { compName = "HeroWork", className, entry, plate }: HeroWorkProps = $props();

  const titleLines = $derived(
    (entry.customTitle || entry.title || "")
      .split("$")
      .map((line) => line.trim())
      .filter(Boolean)
  );
  const heroImage = $derived(entry.image?.[0]);
  const plateLabel = $derived(plate ? formatPlateNumber(plate.number) : undefined);
  const year = $derived(getWorkYear(entry.postDate));

  /** "Makes 12 plates": an honest recipe yield, counted from the project media. */
  const mediaCount = $derived(resolveWorkMediaGroups(entry).reduce((count, group) => count + group.images.length, 0));
  const meta = $derived<WorkMetaItem[]>([
    ...getWorkMeta(entry),
    ...(mediaCount > 0 ? [{ label: "Makes", value: `${mediaCount} ${mediaCount === 1 ? "plate" : "plates"}` }] : [])
  ]);

  const areas = $derived(getWorkAreas(entry));
  const palette = $derived(getWorkPalette(entry));
  const link = $derived(entry.projectLink?.find((item) => item?.url && !item.isEmpty));
  const linkHost = $derived(getLinkHost(link?.url));
  const hasIngredients = $derived(areas.length > 0 || palette.length > 0 || Boolean(link?.url));

  /** projectDescription is the long method; description is then the short intro. */
  const preparation = $derived(entry.projectDescription || entry.description || undefined);
  const lede = $derived(entry.projectDescription ? entry.descriptionPlain?.trim() || undefined : undefined);
  const clientWords = $derived(toPlainText(entry.clientWords));
  const client = $derived(entry.client?.[0]?.title);
</script>

<article
  class={cx("recipe span-full page-warm fluid-grid", className)}
  data-comp={compName}
  aria-labelledby="recipe-title"
>
  <RunningHead
    className="recipe-running-head span-content"
    section="Work"
    jp={jp.titleShort}
    folio={plateLabel ?? year}
  />

  {#if meta.length > 0}
    <dl class="recipe-meta span-content">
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

  <div class="recipe-spread span-content">
    <figure class="recipe-plate">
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
      {#if plateLabel}
        <figcaption class="plate-caption">
          <NumberDot n={plate?.number ?? ""} decorative={true} />
          <span>Plate {plateLabel}{plate ? ` of ${formatPlateNumber(plate.total)}` : ""}</span>
        </figcaption>
      {/if}
    </figure>

    <div class="recipe-body">
      <h1 class="recipe-title" id="recipe-title">
        {#each titleLines as line, index (`${line}-${index}`)}
          {#if index > 0}<br />{/if}{line}
        {/each}
      </h1>
      <InkRule weight="thick" className="recipe-rule" />
      {#if lede}
        <p class="recipe-lede">{lede}</p>
      {/if}

      <div class="recipe-columns" data-has-ingredients={hasIngredients ? "" : undefined}>
        {#if hasIngredients}
          <section class="ingredients" aria-labelledby="ingredients-title">
            <h2 class="column-title" id="ingredients-title">
              <span>Ingredients</span>
              <span class="column-jp" lang="ja" aria-hidden="true">{jp.ingredients}</span>
            </h2>

            {#if areas.length > 0}
              <ol class="ingredient-list">
                {#each areas as area, i (area)}
                  <li><NumberDot n={i + 1} size="sm" decorative={true} /><span>{area}</span></li>
                {/each}
              </ol>
            {/if}

            {#if palette.length > 0}
              <h3 class="ingredient-subtitle">Palette</h3>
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
              <p class="served">
                <span class="served-label">Served at</span>
                <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.linkText || link.text || linkHost}<span class="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            {/if}
          </section>
        {/if}

        {#if preparation}
          <section class="preparation" aria-labelledby="preparation-title">
            <h2 class="column-title" id="preparation-title">
              <span>Preparation</span>
              <span class="column-jp" lang="ja" aria-hidden="true">{jp.process}</span>
            </h2>
            <RichText className="preparation-text" html={preparation} />
          </section>
        {/if}
      </div>
    </div>
  </div>

  {#if clientWords}
    <figure class="recipe-quote">
      <blockquote>
        <p>“{clientWords}”</p>
      </blockquote>
      {#if client}<figcaption>— in the words of {client}</figcaption>{/if}
    </figure>
  {/if}
</article>

<style>
  @layer components {
    .recipe {
      row-gap: clamp(1.75rem, 3.5vw, 3rem);
      padding-block: clamp(1.5rem, 3vw, 2.5rem) clamp(3.5rem, 7vw, 6.5rem);
      color: var(--color-ink);
    }

    /* Meta row — "Difficulty ●○○ · Makes 2 · Preparation 5 min". */
    .recipe-meta {
      display: flex;
      flex-wrap: wrap;
      margin: 0;
      border-block: var(--rule-hair) solid var(--color-ink);
    }

    .meta-item {
      display: flex;
      align-items: baseline;
      gap: 0.5rem;
      padding-block: 0.7rem;
      padding-inline: 0 1.25rem;
      margin-inline-end: 1.25rem;
      border-inline-end: var(--rule-hair) solid var(--color-pencil);

      &:last-child {
        border-inline-end: 0;
        margin-inline-end: 0;
      }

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

    .recipe-spread {
      display: grid;
      gap: clamp(2rem, 4vw, 3.5rem);

      @media (width >= 64rem) {
        grid-template-columns: repeat(12, minmax(0, 1fr));
        column-gap: var(--col-gap);
        align-items: start;
      }
    }

    .recipe-plate {
      display: grid;
      gap: 0.75rem;
      margin: 0;

      @media (width >= 64rem) {
        grid-column: 1 / span 5;
        position: sticky;
        inset-block-start: 6.5rem;
      }
    }

    .plate-frame {
      aspect-ratio: 4 / 5;
      overflow: clip;
      background-color: var(--color-paper);
      border: var(--rule-hair) solid var(--color-ink);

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

    .plate-caption {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      font-size: var(--text-xs);
      font-weight: 600;
      letter-spacing: 0.04em;
      font-variant-numeric: tabular-nums;
    }

    .recipe-body {
      display: grid;
      gap: clamp(1.25rem, 2.5vw, 2rem);
      align-content: start;
      min-inline-size: 0;

      @media (width >= 64rem) {
        grid-column: 7 / span 6;
      }
    }

    .recipe-title {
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

    .recipe-lede {
      max-inline-size: var(--measure);
      font-size: var(--text-lg);
      font-weight: 600;
      line-height: 1.45;
    }

    .recipe-columns {
      display: grid;
      gap: clamp(2rem, 4vw, 3rem);
      padding-block-start: 0.5rem;

      /* Ingredients beside preparation when the body column is wide enough. */
      @media (width >= 40rem) and (width < 64rem) {
        &[data-has-ingredients] {
          grid-template-columns: minmax(11rem, 1fr) minmax(0, 2fr);
        }
      }

      @media (width >= 90rem) {
        &[data-has-ingredients] {
          grid-template-columns: minmax(10rem, 1fr) minmax(0, 1.8fr);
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

    .ingredient-list {
      display: grid;
      gap: 0.6rem;
      margin: 0;
      padding: 0;
      list-style: none;

      & li {
        display: flex;
        align-items: baseline;
        gap: 0.6rem;
        font-size: var(--text-sm);
        font-weight: 700;
        line-height: 1.3;
      }

      & li :global(.number-dot) {
        translate: 0 0.15em;
      }
    }

    .ingredient-subtitle {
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

    .served {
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

    .served-label {
      font-family: var(--font-hand);
      font-size: var(--text-base);
    }

    /* Handwritten client quote, like the book's pull quotes. */
    .recipe-quote {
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
    .recipe :global(.recipe-rule) {
      max-inline-size: 10rem;
    }

    .recipe :global(.preparation-text) {
      max-inline-size: var(--measure);
    }
  }
</style>
