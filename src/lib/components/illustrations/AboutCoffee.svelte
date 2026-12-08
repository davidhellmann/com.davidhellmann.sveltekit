<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";

  /** Fine-liner drawing: a steaming cup of coffee on a saucer. Decorative. */
  type AboutCoffeeProps = {
    compName?: string;
    className?: string;
  };

  const { compName = "AboutCoffee", className }: AboutCoffeeProps = $props();
</script>

<svg
  class={cx("about-drawing", className)}
  data-comp={compName}
  viewBox="0 6 160 102"
  aria-hidden="true"
  focusable="false"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <!-- steam -->
  <path
    stroke-width="1.5"
    d="M70 37c-4-5 4-8 0-13s3-8 1-12M82 34c-3.6-4.6 3.6-7.2 0-11.8s3-7.4 1-11M94 37c-4-5 4-8 0-13"
  />
  <!-- saucer -->
  <path
    class="fill-sand"
    d="M28 99.5c-2.6-1.6-1.4-3.6 2.6-4.6 28-6 70-6 100 0 4 1 5.2 3 2.6 4.6-16 7-89.2 7-105.2 0Z"
  />
  <!-- handle -->
  <path
    d="M112.5 56c8.6-3.4 15.6 1 15.1 8.6-.5 7.3-7 12.6-16.8 13.6M111 62.6c4.4-1.6 8 .4 7.8 4-.2 3.4-3.4 6-7.9 6.6"
  />
  <!-- cup -->
  <path
    class="fill-paper"
    d="M46 46c22 2 46 2 68 0-1 18-3.6 34-9 45.4-1.3 2.6-3.6 4-6.5 4.1-12.5.4-25 .4-37.4 0-2.9-.1-5.2-1.5-6.5-4.1C49.5 80 47 64 46 46Z"
  />
  <path d="M46 46c6-3.4 62-3.4 68 0" />
  <!-- coffee -->
  <path class="fill-ink" stroke="none" d="M51 46.6c17.6-2.2 40.4-2.2 58 0-17.6 1.3-40.4 1.3-58 0Z" />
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

    .fill-ink {
      fill: currentColor;
    }
  }
</style>
