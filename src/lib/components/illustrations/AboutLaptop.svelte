<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";

  /** Fine-liner drawing: an open laptop with a few lines of code. Decorative. */
  type AboutLaptopProps = {
    compName?: string;
    className?: string;
  };

  const { compName = "AboutLaptop", className }: AboutLaptopProps = $props();
</script>

<svg
  class={cx("about-drawing", className)}
  data-comp={compName}
  viewBox="0 10 160 100"
  aria-hidden="true"
  focusable="false"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <!-- lid -->
  <path
    class="fill-sand"
    d="M34 16.5c30-1.2 62-1.4 93 .3 1.4 21 1.6 42 1 63.4-31 .8-63 .7-94.6-.2-.6-21.4-.4-42.6.6-63.5Z"
  />
  <!-- screen -->
  <path
    class="fill-paper"
    d="M41 24c26-.8 53-.9 79 .2.6 16.6.7 33 .3 49.6-26.4.5-53 .4-79.5-.1-.4-16.6-.3-33.2.2-49.7Z"
  />
  <!-- code on screen -->
  <path stroke-width="1.5" d="M49 33.5h21M49 41.5h37M56.5 49.5h29M56.5 57.5h17M49 65.5h25M90 33.5h8" />
  <!-- base -->
  <path class="fill-paper" d="M33.5 80.5 14 101c44.6 2.2 89 2.2 133 0l-19.4-20.6" />
  <path d="M14 101c.3 2.8 1.6 4.6 4 5 41 1.4 83 1.3 124-.2 2.5-.6 4-2.4 4.8-4.8" />
  <!-- keys + trackpad -->
  <path stroke-width="1.25" stroke-dasharray="6 6" d="M36.5 86.5h87M30.5 92.5h99" />
  <path d="M67.5 97.6c8.4-.4 16.6-.4 25 .1" />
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
