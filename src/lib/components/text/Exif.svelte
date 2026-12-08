<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import { getCameraLabel, getExifSettings, parseExif } from "#lib/components/photos/exif.js";

  /**
   * Camera "ingredients" set in small print: body · lens, then
   * focal length · aperture · shutter · ISO. Invalid EXIF renders nothing.
   */
  type ExifProps = {
    compName?: string;
    className?: string;
    exif?: string | null;
    spacing?: "default" | "compact";
    showCamera?: boolean;
    showLens?: boolean;
    showSettings?: boolean;
  };

  const {
    compName = "Exif",
    className,
    exif,
    spacing = "default",
    showCamera = true,
    showLens = false,
    showSettings = true
  }: ExifProps = $props();

  const parsed = $derived(parseExif(exif));
  const camera = $derived(showCamera ? getCameraLabel(parsed) : undefined);
  const lens = $derived(showLens && parsed?.lensModel !== parsed?.cameraModel ? parsed?.lensModel : undefined);
  const settings = $derived(showSettings ? getExifSettings(parsed) : []);
</script>

{#if camera || lens || settings.length > 0}
  <span data-comp={compName} data-spacing={spacing} class={cx("exif", className)}>
    {#if camera || lens}
      <span class="gear">
        {#if camera}<span class="item">{camera}</span>{/if}
        {#if lens}<span class="item">{lens}</span>{/if}
      </span>
    {/if}
    {#if settings.length > 0}
      <span class="settings">
        {#each settings as setting, i (`${setting}-${i}`)}
          <span class="item">{setting}</span>
        {/each}
      </span>
    {/if}
  </span>
{/if}

<style>
  @layer components {
    .exif {
      display: inline-flex;
      flex-direction: column;
      gap: 0.2em;
      font-family: var(--font-body);
      font-size: var(--text-sm);
      line-height: var(--leading-snug);
      font-variant-numeric: tabular-nums;

      &[data-spacing="compact"] {
        font-size: var(--text-xs);
        gap: 0;
      }
    }

    .gear,
    .settings {
      display: flex;
      flex-wrap: wrap;
      column-gap: 0.45em;
    }

    .gear {
      font-weight: 700;
    }

    .settings {
      font-weight: 500;
      color: var(--color-ink-soft);
    }

    .item + .item::before {
      content: "·" / "";
      margin-inline-end: 0.45em;
      font-weight: 400;
    }

    :global(:where([data-theme="dark"], [data-theme="dark"] *)) .settings {
      color: inherit;
    }
  }
</style>
