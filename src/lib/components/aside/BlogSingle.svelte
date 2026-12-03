<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import Pill from "#lib/components/text/Pill.svelte";

  type AsideBlogSingleProps = {
    compName?: string;
    className?: string;
    category?: {
      title?: string;
      url?: string;
    };
  };

  const { compName = "AsideBlogSingle", className, category }: AsideBlogSingleProps = $props();
</script>

{#if category}
  <div data-comp={compName} class={cx("aside-blog-single", className)}>
    {#if category?.title}
      <Pill text={category?.title} url={category?.url} />
    {/if}
  </div>
{/if}

<style>
  @layer components {
    .aside-blog-single {
      position: sticky;
      inset-block-start: calc(var(--spacing) * 12);
    }
  }
</style>
