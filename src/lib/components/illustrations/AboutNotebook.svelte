<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";

  /** Fine-liner drawing: a spiral notebook with a sketch, and a pen. Decorative. */
  type AboutNotebookProps = {
    compName?: string;
    className?: string;
  };

  const { compName = "AboutNotebook", className }: AboutNotebookProps = $props();

  const rings = [30, 39, 48, 57, 66, 75, 84, 93];
</script>

<svg
  class={cx("about-drawing", className)}
  data-comp={compName}
  viewBox="0 16 160 96"
  aria-hidden="true"
  focusable="false"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <!-- page edge (thickness) -->
  <path d="M94 21.4l3.6 2.2 1.6 75.4-3.6 2.4" />
  <!-- page -->
  <path class="fill-paper" d="M28 22c22-1.3 44-1.5 66-.6l1.6 80c-22 1-44.4 1.2-66.6.6L28 22Z" />
  <!-- spiral -->
  {#each rings as y (y)}
    <path d={`M24 ${y}c2.6-1.8 5.6-1.6 7.5.4`} />
  {/each}
  <!-- writing -->
  <path
    stroke-width="1.4"
    d="M40 36c14-.4 28-.4 42 0M40 45c10-.3 21-.3 31 0M40 54c14-.4 28-.3 42 .1M40 63c8-.2 16-.2 24 0"
  />
  <!-- little wireframe sketch -->
  <path
    stroke-width="1.4"
    d="M42 73.5c7-.4 14-.4 21 0l.4 14.6c-7 .3-14 .3-21.2-.1L42 73.5ZM42.4 73.6l20.8 14.4M68 79c3 2 6-2 9 0s6 2 9 0"
  />
  <!-- pen -->
  <path class="fill-sand" d="M104 96 136 26c1-2.1 3.3-3 5.3-2 2 1 2.8 3.3 1.8 5.4L111.5 99.6 102.4 106.4 104 96Z" />
  <path d="M104 96c2.4 1.6 5 2.8 7.5 3.6M139.4 31l-6.5 14.5" />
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
