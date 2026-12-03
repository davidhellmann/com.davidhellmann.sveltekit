<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";

  type Exif =
    | {
        focalLength: string;
        lensMake: string;
        lensModel: string;
        cameraMake: string;
        cameraModel: string;
        iso: string;
        aperture: string;
        focalLengthFilm: string;
        shutterSpeed: string;
        dateTime: string;
        dateTimeOriginal: string;
      }
    | undefined;

  type ExifProps = {
    compName?: string;
    className?: string;
    exif?: string;
    spacing?: "default" | "compact";
    showCamera?: boolean;
    showSettings?: boolean;
  };

  const {
    compName = "Exif",
    className,
    exif,
    spacing = "default",
    showCamera = true,
    showSettings = true
  }: ExifProps = $props();

  const exifParsed = $derived<Exif>(exif ? JSON.parse(exif) : undefined);
</script>

{#if exif}
  <div data-comp={compName} data-spacing={spacing} class={cx("exif", className)}>
    {#if showCamera}
      <div class="camera">
        {#if exifParsed?.cameraMake && exifParsed.cameraModel && exifParsed.lensModel}
          <span>
            {#if exifParsed.lensModel.includes(exifParsed.cameraModel)}{exifParsed.cameraMake}
            {/if}
            {exifParsed.cameraModel}
          </span>
        {/if}
      </div>
    {/if}
    {#if showSettings}
      <div class="settings">
        {#if exifParsed?.focalLength}
          <span>{exifParsed?.focalLength}</span>
        {/if}
        {#if exifParsed?.aperture}
          <span>{exifParsed?.aperture}</span>
        {/if}
        {#if exifParsed?.shutterSpeed}
          <span>{exifParsed?.shutterSpeed}</span>
        {/if}
        {#if exifParsed?.iso}
          <span>ISO{exifParsed?.iso}</span>
        {/if}
      </div>
    {/if}
  </div>
{/if}

<style>
  @layer components {
    .exif {
      font-family: var(--font-mono);
      font-size: var(--text-2xs);
      line-height: var(--text-2xs--line-height);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      column-gap: calc(var(--spacing) * 8);

      @container (width >= 20rem) {
        font-size: var(--text-xs);
        line-height: var(--text-xs--line-height);
      }

      &[data-spacing="compact"] {
        column-gap: calc(var(--spacing) * 4);
      }
    }

    .camera {
      display: flex;
      column-gap: calc(var(--spacing) * 4);

      [data-spacing="compact"] & {
        column-gap: calc(var(--spacing) * 2);
      }
    }

    .settings {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      border-inline-start: 1px solid var(--color-neutral-200);
      border-block-start: 1px solid var(--color-neutral-200);

      & > :global(*) {
        border-inline-end: 1px solid var(--color-neutral-200);
        border-block-end: 1px solid var(--color-neutral-200);
        padding-inline: calc(var(--spacing) * 1.5);
        padding-block: calc(var(--spacing) * 0.5);
      }
    }
  }
</style>
