<script lang="ts">
  import type { Snippet } from "svelte";
  import { cx } from "#lib/utils/classNames.js";

  /**
   * The black opener of a page: it continues the black masthead, so header and
   * opener read as one inverted block above the white content. Children sit in
   * its own fluid grid (use `span-content` etc.); see `.ink-band` in layout.css.
   */
  type PageBandProps = {
    compName?: string;
    className?: string;
    children: Snippet;
  };

  const { compName = "PageBand", className, children }: PageBandProps = $props();
</script>

<div class={cx("ink-band page-band fluid-grid", className)} data-comp={compName}>
  {@render children()}
</div>
