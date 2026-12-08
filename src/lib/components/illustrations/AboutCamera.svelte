<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";

  /** Fine-liner drawing: a compact camera, seen from the front. Decorative. */
  type AboutCameraProps = {
    compName?: string;
    className?: string;
  };

  const { compName = "AboutCamera", className }: AboutCameraProps = $props();
</script>

<svg
  class={cx("about-drawing", className)}
  data-comp={compName}
  viewBox="0 14 160 88"
  aria-hidden="true"
  focusable="false"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <!-- shutter button + strap lugs -->
  <path d="M35 33.3v-4.2c0-1 .7-1.7 1.7-1.7h7.4c1 0 1.7.7 1.7 1.7v4M24 48.5h-6.5M137.1 48.5h6.5" />
  <!-- body -->
  <path
    class="fill-paper"
    d="M24 42c0-5 3.5-8.5 9-8.6l17-.3 7.5-11.2c1-1.5 2.5-2.2 4.4-2.2l37 .1c1.9 0 3.3.8 4.3 2.3l7.2 11.1 17.6.2c5.3 0 8.8 3.6 8.9 8.8l.3 44.6c0 5.6-3.4 9-9 9.1-31.6.6-63.4.6-95 0-5.4-.1-8.9-3.6-8.9-9.1L24 42Z"
  />
  <!-- viewfinder + flash -->
  <path
    d="M71 24.5h18c.9 0 1.5.6 1.5 1.5v3.4c0 .9-.6 1.5-1.5 1.5H71c-.9 0-1.5-.6-1.5-1.5V26c0-.9.6-1.5 1.5-1.5ZM113.5 41h12c1 0 1.6.6 1.6 1.6v5c0 1-.6 1.6-1.6 1.6h-12c-1 0-1.6-.6-1.6-1.6v-5c0-1 .6-1.6 1.6-1.6Z"
  />
  <!-- grip -->
  <path stroke-width="1.25" stroke-dasharray="4 6" d="M32 51v31" />
  <!-- lens -->
  <path
    class="fill-sand"
    d="M80 42c12.4-.3 22.3 9.6 22 22.2-.3 12.1-10 21.7-22.2 21.8-12.2 0-21.9-9.9-21.7-22.2C58.5 51.9 68 42.3 80 42Z"
  />
  <path
    class="fill-paper"
    d="M80 50.5c7.6 0 13.6 6 13.5 13.6 0 7.4-6.1 13.4-13.6 13.4-7.5 0-13.5-6.1-13.4-13.6.1-7.4 6.1-13.4 13.5-13.4Z"
  />
  <path d="M72.5 58.5c1.6-1.9 3.6-3 6-3.4" />
</svg>

<style>
  @layer components {
    .about-drawing {
      display: block;
      inline-size: 100%;
      block-size: auto;
      overflow: visible;
    }

    /* Fine-liner: the pen keeps its width at any drawing size. */
    .about-drawing path {
      vector-effect: non-scaling-stroke;
    }

    .fill-sand {
      fill: var(--color-sand);
    }

    .fill-paper {
      fill: var(--color-paper);
    }
  }
</style>
