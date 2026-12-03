<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";

  type GridLinesContext = "blog" | "home";

  type GridLinesProps = {
    compName?: string;
    className?: string;
    context?: GridLinesContext;
  };

  let { compName = "GridLines", className, context = "blog" }: GridLinesProps = $props();
</script>

<div data-comp={compName} data-context={context} class={cx("grid-lines", className)}>
  <div class="inner">aa</div>
</div>

<style>
  @layer components {
    .grid-lines {
      position: fixed;
      block-size: 100vh;
      inline-size: 100%;
      max-inline-size: 2000px;
      pointer-events: none;
      inset-inline-start: 50%;
      inset-block-start: 0;
      translate: -50% 0;
      z-index: 9999;
      padding-inline: var(--spacing-fluid);

      &[data-context="blog"] {
        border-color: var(--color-neutral-500);
      }

      &[data-context="home"] {
        background-color: blue;
      }
    }

    .inner {
      border-inline: 1px dashed var(--color-neutral-400);
      position: absolute;
      inset-block: 0;
      inset-inline: var(--spacing-fluid);
    }
  }
</style>
