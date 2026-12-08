<script lang="ts">
  import type { ComponentProps } from "svelte";
  import { cx } from "#lib/utils/classNames.js";
  import type Image from "#lib/components/media/Image.svelte";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import Exif from "#lib/components/text/Exif.svelte";
  import { getExifSettings, parseExif } from "#lib/components/photos/exif.js";
  import { toFolio } from "#lib/components/photos/plates.js";
  import { jp } from "#lib/data/japanese.js";

  /**
   * "Ingredients" of a photo series: the EXIF of every plate, keyed by the
   * same plate numbers as the captions — like a cookbook's ingredient list. Plates without EXIF are skipped.
   */
  type PhotosIngredientsProps = {
    compName?: string;
    className?: string;
    images: ComponentProps<typeof Image>["image"][];
  };

  const { compName = "PhotosIngredients", className, images }: PhotosIngredientsProps = $props();

  const rows = $derived(
    images.flatMap((image, index) => {
      const exif = image?.__typename === "images_Asset" ? image.exif : undefined;
      const parsed = parseExif(exif);
      return parsed && typeof exif === "string" && getExifSettings(parsed).length > 0
        ? [{ n: index + 1, exif, parsed }]
        : [];
    })
  );

  /** Show the camera/lens per line only when the series mixes gear. */
  const mixedCameras = $derived(new Set(rows.map((row) => row.parsed.cameraModel).filter(Boolean)).size > 1);
  const mixedLenses = $derived(new Set(rows.map((row) => row.parsed.lensModel).filter(Boolean)).size > 1);

  const titleId = $props.id();
</script>

{#if rows.length > 0}
  <section class={cx("photos-ingredients", className)} data-comp={compName} aria-labelledby={`${titleId}-title`}>
    <SectionTitle
      tag="h2"
      id={`${titleId}-title`}
      jp={jp.ingredients}
      title="Ingredients"
      kicker="Key to the plates"
      size="md"
    />

    <ol class="key">
      {#each rows as row (row.n)}
        <li class="key-item" value={row.n}>
          <span class="key-no" aria-hidden="true">{toFolio(row.n)}</span>
          <span class="sr-only">Plate {row.n}:</span>
          <Exif exif={row.exif} showCamera={mixedCameras} showLens={mixedLenses} spacing="compact" />
        </li>
      {/each}
    </ol>
  </section>
{/if}

<style>
  @layer components {
    .photos-ingredients {
      display: grid;
      gap: clamp(1.5rem, 3vw, 2.5rem);
      padding-block-start: clamp(1.5rem, 3vw, 2.5rem);
      border-block-start: var(--rule-thin) solid var(--color-ink);
    }

    .key {
      margin: 0;
      padding: 0;
      list-style: none;
      columns: 15rem auto;
      column-gap: var(--col-gap);
    }

    .key-item {
      display: flex;
      align-items: baseline;
      gap: 0.75rem;
      padding-block: 0.45rem;
      break-inside: avoid;
    }

    .key-no {
      flex: none;
      min-inline-size: 2ch;
      font-size: var(--text-xs);
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      color: var(--color-graphite);
    }
  }
</style>
