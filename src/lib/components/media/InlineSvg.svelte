<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";

  type InlineSvgProps = {
    compName?: string;
    className?: string;
    svgCode: string;
  };

  const { compName = "InlineSvg", className, svgCode = "" }: InlineSvgProps = $props();
</script>

{#if svgCode}
  <div class={cx("inline-svg", className)} data-comp={compName} data-waypoint-target>
    <!-- eslint-disable-next-line -->
    {@html svgCode}
  </div>
{/if}

<style>
  @layer components {
    .inline-svg :global(svg) {
      inline-size: 100%;
      block-size: auto;
    }
  }
</style>
