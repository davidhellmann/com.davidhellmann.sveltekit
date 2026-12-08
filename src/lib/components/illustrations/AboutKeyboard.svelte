<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";

  /** Fine-liner drawing: a keyboard from above, with its cable. Decorative. */
  type AboutKeyboardProps = {
    compName?: string;
    className?: string;
  };

  const { compName = "AboutKeyboard", className }: AboutKeyboardProps = $props();

  // Relative key widths per row; each row is stretched to the same length.
  const rows = [
    { y: 46.5, h: 7, weights: Array.from({ length: 12 }, () => 1) },
    { y: 56, h: 7, weights: [1.5, ...Array.from({ length: 10 }, () => 1), 1.5] },
    { y: 65.5, h: 7, weights: [1.8, ...Array.from({ length: 9 }, () => 1), 2.2] },
    { y: 75, h: 6.5, weights: [1.2, 1.2, 1.2, 6, 1.2, 1.2, 1.2] }
  ];

  const START = 20;
  const LENGTH = 124;
  const GAP = 1.9;

  // Deterministic wobble so the keys look hand-placed but render the same everywhere.
  const wobble = (seed: number, amount: number) => Math.round(Math.sin(seed * 78.233 + 1.3) * amount * 100) / 100;

  const keys = rows.flatMap((row, rowIndex) => {
    const total = row.weights.reduce((sum, weight) => sum + weight, 0);
    const unit = (LENGTH - GAP * (row.weights.length - 1)) / total;
    let x = START;
    return row.weights.map((weight, keyIndex) => {
      const seed = rowIndex * 20 + keyIndex + 1;
      const key = {
        id: `${rowIndex}-${keyIndex}`,
        x: Math.round((x + wobble(seed, 0.35)) * 100) / 100,
        y: Math.round((row.y + wobble(seed + 7, 0.4)) * 100) / 100,
        w: Math.round(weight * unit * 100) / 100,
        h: row.h,
        r: wobble(seed + 3, 1)
      };
      x += weight * unit + GAP;
      return {
        ...key,
        cx: Math.round((key.x + key.w / 2) * 100) / 100,
        cy: Math.round((key.y + key.h / 2) * 100) / 100
      };
    });
  });
</script>

<svg
  class={cx("about-drawing", className)}
  data-comp={compName}
  viewBox="0 4 160 86"
  aria-hidden="true"
  focusable="false"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <!-- cable -->
  <path d="M92 40c0-6 3-9.5 8.5-11 6-1.6 9-5.6 8-11.5-.8-4.6 1.6-8 6-9.5" />
  <!-- case -->
  <path
    class="fill-sand"
    d="M14 40c44-2.2 88-2.4 132-.4 1.8.1 3 1.4 3 3.2l-.6 38c0 1.8-1.4 3.2-3.2 3.2-43.6 1.4-87.4 1.4-131 .2-1.8 0-3.2-1.5-3.2-3.3l.2-37.6c0-1.8 1.2-3.2 2.8-3.3Z"
  />
  <!-- keys -->
  <g class="fill-paper" stroke-width="1.25">
    {#each keys as key (key.id)}
      <rect
        x={key.x}
        y={key.y}
        width={key.w}
        height={key.h}
        rx="1.3"
        transform={`rotate(${key.r} ${key.cx} ${key.cy})`}
      />
    {/each}
  </g>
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
    .about-drawing :is(path, rect) {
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
