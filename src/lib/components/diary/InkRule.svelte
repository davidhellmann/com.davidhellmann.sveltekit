<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";

  /** Printed rule: hairline, or the thick brushed bar used under cover titles. */
  type InkRuleProps = {
    compName?: string;
    className?: string;
    weight?: "hair" | "thin" | "thick";
  };

  const { compName = "InkRule", className, weight = "thin" }: InkRuleProps = $props();
</script>

<hr class={cx("ink-rule", className)} data-comp={compName} data-weight={weight} />

<style>
  @layer components {
    .ink-rule {
      border: 0;
      margin: 0;
      inline-size: 100%;
      background-color: currentColor;
      block-size: var(--rule-thin);

      &[data-weight="hair"] {
        block-size: var(--rule-hair);
        opacity: 0.35;
      }

      &[data-weight="thick"] {
        block-size: var(--rule-thick);
        /* dry-brush ends */
        clip-path: polygon(0 18%, 1.5% 0, 99% 8%, 100% 60%, 98.6% 100%, 0.8% 88%);
      }
    }
  }
</style>
