<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";

  /**
   * Book-style running head: section name · Japanese label · folio (page number).
   * Purely ornamental, so it is hidden from assistive tech.
   */
  type RunningHeadProps = {
    compName?: string;
    className?: string;
    section: string;
    jp?: string;
    folio?: string | number;
    /** Mirror the layout like a left-hand page (folio first). */
    verso?: boolean;
  };

  const { compName = "RunningHead", className, section, jp, folio, verso = false }: RunningHeadProps = $props();

  const formatFolio = (value: string | number | undefined) =>
    typeof value === "number" ? String(value).padStart(2, "0") : value;
</script>

<div class={cx("running-head", className)} data-comp={compName} data-verso={verso ? "" : undefined} aria-hidden="true">
  <span class="section">{section}</span>
  {#if jp}<span class="jp" lang="ja">{jp}</span>{/if}
  {#if folio !== undefined}<span class="folio">{formatFolio(folio)}</span>{/if}
</div>

<style>
  @layer components {
    .running-head {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: baseline;
      gap: 1rem;
      font-family: var(--font-body);
      font-size: var(--text-xs);
      font-weight: 600;
      line-height: 1;
      letter-spacing: 0.02em;
      color: currentColor;
    }

    .section {
      justify-self: start;
    }

    .jp {
      justify-self: center;
      font-family: var(--font-jp);
      font-weight: 400;
      letter-spacing: 0.3em;
      margin-inline-end: -0.3em;
    }

    .folio {
      justify-self: end;
      font-variant-numeric: tabular-nums;
    }

    .running-head[data-verso] {
      .section {
        grid-column: 3;
        grid-row: 1;
        justify-self: end;
        font-style: italic;
      }

      .jp {
        grid-column: 2;
        grid-row: 1;
      }

      .folio {
        grid-column: 1;
        grid-row: 1;
        justify-self: start;
      }
    }
  }
</style>
