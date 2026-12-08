<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";

  /**
   * Section divider: one short horizontal brush stroke (pressed start, dry
   * tapering end) instead of a ruled line. Decorative only. `flip` mirrors it
   * and `tilt` angles it slightly, so neighbouring dividers differ.
   */
  type BrushDividerProps = {
    compName?: string;
    className?: string;
    flip?: boolean;
    /** Slight rotation in degrees. */
    tilt?: number;
  };

  const { compName = "BrushDivider", className, flip = false, tilt = 0 }: BrushDividerProps = $props();
</script>

<div class={cx("brush-divider", className)} data-comp={compName} aria-hidden="true">
  <svg viewBox="0 0 200 20" focusable="false" style:rotate={`${tilt}deg`} style:scale={flip ? "-1 1" : undefined}>
    <path
      d="M2.0 9.7 L4.5 8.9 L6.9 8.1 L9.3 7.4 L11.8 6.6 L14.2 6.0 L16.7 6.1 L19.1 6.2 L21.6 6.3 L24.1 6.4 L26.5 6.4 L29.0 6.5 L31.4 6.5 L33.9 6.5 L36.3 6.5 L38.8 6.5 L41.2 6.5 L43.6 6.4 L46.1 6.4 L48.5 6.4 L51.0 6.4 L53.5 6.4 L55.9 6.4 L58.3 6.4 L60.8 6.5 L63.2 6.5 L65.7 6.6 L68.2 6.6 L70.6 6.6 L73.0 6.6 L75.5 6.6 L78.0 6.5 L80.4 6.5 L82.8 6.4 L85.3 6.3 L87.8 6.3 L90.2 6.2 L92.7 6.2 L95.1 6.2 L97.5 6.2 L100.0 6.2 L102.4 6.3 L104.9 6.3 L107.3 6.3 L109.8 6.3 L112.2 6.3 L114.7 6.3 L117.2 6.2 L119.6 6.2 L122.1 6.1 L124.5 6.0 L126.9 6.0 L129.4 5.9 L131.8 5.9 L134.3 5.9 L136.8 6.0 L139.2 6.0 L141.7 6.1 L144.1 6.1 L146.6 6.2 L149.0 6.2 L151.4 6.2 L153.9 6.3 L156.3 6.2 L158.8 6.2 L161.2 6.2 L163.7 6.2 L166.2 6.2 L168.6 6.2 L171.1 6.2 L173.5 6.3 L175.9 6.4 L178.4 6.5 L180.8 6.7 L183.3 6.8 L185.8 6.9 L188.2 7.1 L190.7 7.2 L193.1 7.3 L195.6 7.4 L198.0 7.4 L198.0 8.2 L195.6 8.4 L193.1 8.5 L190.7 8.7 L188.2 8.8 L185.8 9.1 L183.3 9.3 L180.8 9.5 L178.4 9.7 L175.9 10.0 L173.5 10.2 L171.1 10.3 L168.6 10.5 L166.2 10.6 L163.7 10.8 L161.2 10.9 L158.8 11.0 L156.3 11.1 L153.9 11.2 L151.4 11.4 L149.0 11.5 L146.6 11.7 L144.1 11.9 L141.7 12.1 L139.2 12.3 L136.8 12.5 L134.3 12.7 L131.8 12.9 L129.4 13.0 L126.9 13.1 L124.5 13.2 L122.1 13.3 L119.6 13.3 L117.2 13.4 L114.7 13.5 L112.2 13.6 L109.8 13.7 L107.3 13.8 L104.9 14.0 L102.4 14.1 L100.0 14.3 L97.5 14.4 L95.1 14.6 L92.7 14.7 L90.2 14.8 L87.8 14.8 L85.3 14.9 L82.8 14.9 L80.4 14.9 L78.0 14.9 L75.5 14.9 L73.0 14.9 L70.6 15.0 L68.2 15.1 L65.7 15.1 L63.2 15.2 L60.8 15.3 L58.3 15.4 L55.9 15.5 L53.5 15.5 L51.0 15.5 L48.5 15.5 L46.1 15.5 L43.6 15.4 L41.2 15.4 L38.8 15.3 L36.3 15.3 L33.9 15.2 L31.4 15.2 L29.0 15.2 L26.5 15.2 L24.1 15.2 L21.6 15.3 L19.1 15.3 L16.7 15.3 L14.2 15.3 L11.8 14.7 L9.3 13.8 L6.9 13.0 L4.5 12.1 L2.0 11.2Z"
    />
  </svg>
</div>

<style>
  @layer components {
    .brush-divider {
      display: grid;
      place-items: center;
      padding-block: clamp(2.5rem, 6vw, 5rem);
    }

    svg {
      inline-size: clamp(6rem, 12vw, 9rem);
      block-size: auto;
      fill: currentColor;
    }
  }
</style>
