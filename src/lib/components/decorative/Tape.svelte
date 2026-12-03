<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import { getRandomNumberFromRange } from "#lib/utils/getRandomNumberFromRange.js";

  type TapeSize = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11;
  type TapeRotate = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  type TapeTranslateY = 1 | 2 | 3 | 4 | 5;

  const defaultSize = getRandomNumberFromRange(1, 11) as TapeSize;
  const defaultRotate = getRandomNumberFromRange(1, 8) as TapeRotate;
  const defaultTranslateY = getRandomNumberFromRange(1, 5) as TapeTranslateY;

  type TapeProps = {
    compName?: string;
    className?: string;
    size?: TapeSize;
    rotate?: TapeRotate;
    translateY?: TapeTranslateY;
  };

  const {
    compName = "Tape",
    className,
    size = defaultSize,
    rotate = defaultRotate,
    translateY = defaultTranslateY
  }: TapeProps = $props();
</script>

<div
  data-comp={compName}
  data-size={size}
  data-rotate={rotate}
  data-translate-y={translateY}
  class={cx("tape", className)}
  aria-hidden="true"
></div>

<style>
  @layer components {
    .tape {
      overflow: hidden;
      position: absolute;
      background-image: linear-gradient(
        to bottom right,
        color-mix(in oklch, var(--color-neutral-500) 10%, transparent),
        color-mix(in oklch, var(--color-neutral-100) 10%, transparent),
        color-mix(in oklch, var(--color-neutral-600) 20%, transparent)
      );
      isolation: isolate;
      -webkit-backdrop-filter: blur(2px);
      backdrop-filter: blur(2px);
      box-shadow: inset 0 0 0 2px color-mix(in oklch, var(--color-white) 10%, transparent);
      clip-path: polygon(2% 2%, 100% 4%, 98% 100%, 2% 96%);
      translate: var(--tape-translate-x, 0) var(--tape-translate-y, 0);

      &::after,
      &::before {
        content: "";
        display: flex;
        position: absolute;
        block-size: calc(var(--spacing) * 8);
        filter: blur(var(--blur-xs));
        rotate: 45deg;
        border-radius: var(--radius-full);
        z-index: 10;
      }

      &::after {
        inline-size: calc(var(--spacing) * 0.5);
        background-image: linear-gradient(to bottom, var(--color-white), transparent);
        inset-inline-end: calc(var(--spacing) * 2);
        inset-block-start: calc(var(--spacing) * -2);
      }

      &::before {
        inline-size: calc(var(--spacing) * 4);
        background-image: linear-gradient(
          to bottom,
          color-mix(in oklch, var(--color-white) 20%, transparent),
          transparent
        );
        inset-inline-start: calc(var(--spacing) * 2);
        inset-block-end: calc(var(--spacing) * -2);
      }

      &[data-size="1"],
      &[data-size="4"] {
        inline-size: calc(var(--spacing) * 20);
        block-size: calc(var(--spacing) * 10);
      }
      &[data-size="2"],
      &[data-size="7"] {
        inline-size: calc(var(--spacing) * 24);
        block-size: calc(var(--spacing) * 12);
      }
      &[data-size="3"] {
        inline-size: calc(var(--spacing) * 28);
        block-size: calc(var(--spacing) * 16);
      }
      &[data-size="5"] {
        inline-size: calc(var(--spacing) * 24);
        block-size: calc(var(--spacing) * 10);
      }
      &[data-size="6"] {
        inline-size: calc(var(--spacing) * 28);
        block-size: calc(var(--spacing) * 10);
      }
      &[data-size="8"] {
        inline-size: calc(var(--spacing) * 28);
        block-size: calc(var(--spacing) * 12);
      }
      &[data-size="9"] {
        inline-size: calc(var(--spacing) * 32);
        block-size: calc(var(--spacing) * 12);
      }
      &[data-size="10"] {
        inline-size: calc(var(--spacing) * 16);
        block-size: calc(var(--spacing) * 12);
      }
      &[data-size="11"] {
        inline-size: calc(var(--spacing) * 20);
        block-size: calc(var(--spacing) * 16);
      }

      &[data-rotate="1"] {
        rotate: 1deg;
      }
      &[data-rotate="2"] {
        rotate: 2deg;
      }
      &[data-rotate="3"] {
        rotate: 3deg;
      }
      &[data-rotate="4"] {
        rotate: 6deg;
      }
      &[data-rotate="5"] {
        rotate: -1deg;
      }
      &[data-rotate="6"] {
        rotate: -2deg;
      }
      &[data-rotate="7"] {
        rotate: -3deg;
      }
      &[data-rotate="8"] {
        rotate: -6deg;
      }

      &[data-translate-y="1"] {
        --tape-translate-y: -50%;
      }
      &[data-translate-y="2"] {
        --tape-translate-y: -33.333%;
      }
      &[data-translate-y="3"] {
        --tape-translate-y: calc(var(--spacing) * -4);
      }
      &[data-translate-y="4"] {
        --tape-translate-y: calc(var(--spacing) * -5);
      }
      &[data-translate-y="5"] {
        --tape-translate-y: calc(var(--spacing) * -6);
      }
    }
  }
</style>
