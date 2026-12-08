<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";

  /** Fine-liner drawing of a small rangefinder camera. Decorative. */
  type PhotosCameraProps = {
    compName?: string;
    className?: string;
  };

  const { compName = "PhotosCamera", className }: PhotosCameraProps = $props();
</script>

<svg
  class={cx("photos-camera ink-art", className)}
  data-comp={compName}
  viewBox="0 0 168 116"
  aria-hidden="true"
  focusable="false"
>
  <g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
    <!-- top plate: shutter dial, release, viewfinder hump -->
    <path d="M30 33.5v-8.2c0-1.6 1.1-2.6 2.7-2.6h21.8c1.5 0 2.6 1.1 2.6 2.7v8" />
    <path d="M34.5 22.6v-3.4h17.8v3.3" />
    <path d="M64 33.2v-4.6c0-.9.6-1.4 1.4-1.4h7.4c.9 0 1.4.6 1.4 1.5v4.4" />
    <path d="M108.5 33.4l1.2-6.1c.2-1 .9-1.5 1.9-1.5h17.6c1 0 1.7.6 1.9 1.6l1.1 6" />
    <!-- body -->
    <path
      d="M16.2 40.4c.1-4.2 3-7.1 7.3-7.1 39.6-.4 80.1-.6 120.5.1 4.3.1 7.2 3 7.3 7.3.4 15.6.3 31.4-.1 47.1-.1 4.2-3 7-7.2 7.1-40.2.5-80.5.6-120.6 0-4.2-.1-7.1-3-7.2-7.2-.4-15.8-.4-31.5 0-47.3z"
    />
    <!-- leatherette band -->
    <path d="M16.6 49.6c12.4-.3 25.1-.2 37.6 0" />
    <path d="M113.4 49.4c12.6-.2 25.4-.1 37.9.2" />
    <path d="M16.4 81.6c12.6.2 25.3.2 37.9 0" />
    <path d="M113.2 81.8c12.7.1 25.5 0 38.1-.3" />
    <!-- viewfinder windows -->
    <path d="M120.4 38.6h20.4v10.1h-20.4z" />
    <path d="M27.4 38.8h10.8v7.2H27.4z" />
    <!-- strap lugs -->
    <path d="M16.3 45.2h-6.1M151.7 45.4h6.1" />
  </g>
  <!-- lens barrel, with a flat sand wash -->
  <circle cx="84" cy="66" r="27.5" class="fill-sand" stroke="currentColor" stroke-width="1.75" />
  <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="84" cy="66" r="20.5" stroke-width="1.5" />
    <circle cx="84" cy="66" r="11.8" stroke-width="1.75" class="fill-paper" />
    <path d="M77.6 60.2c2.4-2.4 5.6-3.4 8.8-2.8" stroke-width="1.5" />
    <path d="M84 38.6v3.2M84 90.2v3.1M56.6 66h3.1M108.4 66h3.1" stroke-width="1.25" />
  </g>
</svg>

<style>
  @layer components {
    .photos-camera {
      display: block;
      inline-size: 100%;
      block-size: auto;
      color: var(--color-ink);
    }

    .fill-sand {
      fill: var(--color-sand);
    }

    .fill-paper {
      fill: var(--color-paper);
    }
  }
</style>
