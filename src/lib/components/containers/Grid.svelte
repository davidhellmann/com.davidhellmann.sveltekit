<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import { type Snippet } from "svelte";

  type GridColumns =
    | 1
    | 2
    | 3
    | 4
    | 5
    | 6
    | "grid-cols-auto-min-120"
    | "grid-cols-auto-min-180"
    | "grid-cols-auto-min-260"
    | "grid-cols-auto-min-300"
    | "grid-cols-auto-min-360"
    | "grid-cols-auto-min-480"
    | "work-gallery"
    | "image-gallery";

  type GridGap = "unset" | 0 | 4 | 8 | 16 | 32 | "fluid";

  type GridProps = {
    compName?: string;
    className?: string;
    columns?: GridColumns;
    gap?: GridGap;
    gapX?: GridGap;
    gapY?: GridGap;
    children: Snippet;
  };

  let {
    compName = "Grid",
    className,
    columns = 3,
    gap = "fluid",
    gapX = "unset",
    gapY = "unset",
    children
  }: GridProps = $props();

  const resolvedGap = $derived(gapX !== "unset" || gapY !== "unset" ? "unset" : gap);
</script>

{#if children}
  <div
    data-comp={compName}
    data-columns={columns}
    data-gap={resolvedGap}
    data-gap-x={gapX}
    data-gap-y={gapY}
    class={cx("grid-container", className)}
  >
    {@render children()}
  </div>
{/if}

<style>
  @layer components {
    .grid-container {
      display: grid;

      &[data-columns="1"] {
        grid-template-columns: repeat(1, minmax(0, 1fr));
      }

      &[data-columns="2"] {
        grid-template-columns: repeat(1, minmax(0, 1fr));
        @container (width >= 48rem) {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      &[data-columns="3"] {
        grid-template-columns: repeat(1, minmax(0, 1fr));
        @container (width >= 32rem) {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        @container (width >= 48rem) {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
      }

      &[data-columns="4"] {
        grid-template-columns: repeat(1, minmax(0, 1fr));
        @container (width >= 32rem) {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        @container (width >= 48rem) {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
        @container (width >= 64rem) {
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }
      }

      &[data-columns="5"] {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        @container (width >= 32rem) {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
        @container (width >= 48rem) {
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }
        @container (width >= 64rem) {
          grid-template-columns: repeat(5, minmax(0, 1fr));
        }
      }

      &[data-columns="6"] {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        @container (width >= 32rem) {
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }
        @container (width >= 48rem) {
          grid-template-columns: repeat(6, minmax(0, 1fr));
        }
      }

      &[data-columns="grid-cols-auto-min-120"] {
        grid-template-columns: repeat(auto-fit, minmax(min(120px, 100%), 1fr));
      }
      &[data-columns="grid-cols-auto-min-180"] {
        grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr));
      }
      &[data-columns="grid-cols-auto-min-260"] {
        grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));
      }
      &[data-columns="grid-cols-auto-min-300"] {
        grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
      }
      &[data-columns="grid-cols-auto-min-360"] {
        grid-template-columns: repeat(auto-fit, minmax(min(360px, 100%), 1fr));
      }
      &[data-columns="grid-cols-auto-min-480"] {
        grid-template-columns: repeat(auto-fit, minmax(min(480px, 100%), 1fr));
      }

      &[data-columns="work-gallery"] {
        grid-template-columns: repeat(2, minmax(0, 1fr));

        @media (width >= 48rem) {
          grid-template-columns: repeat(3, minmax(0, 1fr));
          grid-template-rows: repeat(3, minmax(0, 1fr));
        }

        & > :global(*:nth-child(1)) {
          grid-column: span 2 / span 2;
          grid-row: span 3 / span 3;

          @media (width >= 48rem) {
            grid-column: span 3 / span 3;
          }
        }

        & > :global(*:nth-child(6n + 3)) {
          grid-column: span 1 / span 1;
          grid-row: span 2 / span 2;

          @media (width >= 48rem) {
            grid-column: span 2 / span 2;
            grid-row: span 2 / span 2;
          }
        }
      }

      &[data-columns="image-gallery"] {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        grid-template-rows: repeat(3, minmax(0, 1fr));

        @media (width >= 48rem) {
          grid-template-columns: repeat(3, minmax(0, 1fr));
          grid-template-rows: repeat(2, minmax(0, 1fr));
        }

        & > :global(img) {
          block-size: 100%;
        }

        & > :global(img:nth-child(1)) {
          grid-column: span 1 / span 1;
          grid-row: span 1 / span 1;

          @media (width >= 48rem) {
            grid-column: span 2 / span 2;
            grid-row: span 2 / span 2;
          }
        }

        & > :global(img:nth-child(2)) {
          grid-column: span 1 / span 1;
          grid-row: span 1 / span 1;
        }

        & > :global(img:nth-child(3)) {
          grid-column: span 2 / span 2;
          grid-row: span 2 / span 2;

          @media (width >= 48rem) {
            grid-column: span 1 / span 1;
            grid-row: span 1 / span 1;
          }
        }
      }

      &[data-gap="0"] {
        gap: 0;
      }
      &[data-gap="4"] {
        gap: calc(var(--spacing) * 4);
      }
      &[data-gap="8"] {
        gap: calc(var(--spacing) * 8);
      }
      &[data-gap="16"] {
        gap: calc(var(--spacing) * 16);
      }
      &[data-gap="32"] {
        gap: calc(var(--spacing) * 32);
      }
      &[data-gap="fluid"] {
        gap: var(--spacing-fluid);
      }

      &[data-gap-x="0"] {
        column-gap: 0;
      }
      &[data-gap-x="4"] {
        column-gap: calc(var(--spacing) * 4);
      }
      &[data-gap-x="8"] {
        column-gap: calc(var(--spacing) * 8);
      }
      &[data-gap-x="16"] {
        column-gap: calc(var(--spacing) * 16);
      }
      &[data-gap-x="32"] {
        column-gap: calc(var(--spacing) * 32);
      }
      &[data-gap-x="fluid"] {
        column-gap: var(--spacing-fluid);
      }

      &[data-gap-y="0"] {
        row-gap: 0;
      }
      &[data-gap-y="4"] {
        row-gap: calc(var(--spacing) * 4);
      }
      &[data-gap-y="8"] {
        row-gap: calc(var(--spacing) * 8);
      }
      &[data-gap-y="16"] {
        row-gap: calc(var(--spacing) * 16);
      }
      &[data-gap-y="32"] {
        row-gap: calc(var(--spacing) * 32);
      }
      &[data-gap-y="fluid"] {
        row-gap: var(--spacing-fluid);
      }
    }
  }
</style>
