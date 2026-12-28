<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";

  type BrowserBarProps = {
    className?: string;
  };

  let { className }: BrowserBarProps = $props();
</script>

<span class={cx("browser", className)} aria-hidden="true">
  <span class="dot dot-close"></span>
  <span class="dot dot-min"></span>
  <span class="dot dot-max"></span>
</span>

<style>
  @layer components {
    .browser {
      background-color: var(--bar-color, var(--color-neutral-900));
      border-top-left-radius: var(--radius-lg);
      border-top-right-radius: var(--radius-lg);
      block-size: var(--bar-height, calc(var(--spacing) * 8));
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: var(--dot-gap, var(--spacing));
      padding-inline-start: calc(var(--spacing) * 4);
    }

    .dot {
      display: block;
      border-radius: var(--radius-full);
      inline-size: calc(var(--spacing) * 2);
      block-size: calc(var(--spacing) * 2);
      background-color: var(--dot-color, var(--color-neutral-700));
      transition: background-color var(--default-transition-duration) var(--default-transition-timing-function);
    }
  }
</style>
