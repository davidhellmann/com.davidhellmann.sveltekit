<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";

  /**
   * Book-style running head: section name on the left, Japanese label on the right.
   * No page numbers. Purely ornamental, so it is hidden from assistive tech.
   */
  type RunningHeadProps = {
    compName?: string;
    className?: string;
    section: string;
    jp?: string;
  };

  const { compName = "RunningHead", className, section, jp }: RunningHeadProps = $props();
</script>

<div class={cx("running-head", className)} data-comp={compName} aria-hidden="true">
  <span class="section">{section}</span>
  {#if jp}<span class="jp" lang="ja">{jp}</span>{/if}
</div>

<style>
  @layer components {
    .running-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 1rem;
      font-family: var(--font-body);
      font-size: var(--text-xs);
      font-weight: 600;
      line-height: 1;
      letter-spacing: 0.02em;
      color: currentColor;
    }

    .jp {
      font-family: var(--font-jp);
      font-weight: 400;
      letter-spacing: 0.3em;
      margin-inline-end: -0.3em;
    }
  }
</style>
