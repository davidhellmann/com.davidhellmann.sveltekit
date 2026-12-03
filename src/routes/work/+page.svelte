<script lang="ts">
  import type { PageProps } from "./$types";
  import Seo from "#lib/components/seo/Seo.svelte";
  import GridBentoWork from "#lib/components/containers/GridBentoWork.svelte";
  import { useSplitText } from "#lib/actions/action.splitText.js";

  let { data }: PageProps = $props();
  let workEntry = $derived(data.workEntry);
  let workEntries = $derived(data.workEntries);
</script>

{#if workEntry?.seomatic}
  <Seo seo={workEntry.seomatic} />
{/if}

{#if workEntry?.customTitle}
  <h1 data-split-text class="heading span-content" use:useSplitText={{ direction: "fromTop" }}>
    {#each workEntry.customTitle.split("$") as line, index (`${line}-${index}`)}
      {#if index > 0}<br />{/if}
      {line}
    {/each}
  </h1>
{/if}

{#if workEntries}
  <GridBentoWork theme="dark" className="work-bento-list span-content" entries={workEntries} prioritizeFirst={true} />
{/if}

<style>
  @layer components {
    .heading {
      color: var(--color-neon-pink);
      font-size: var(--text-7xl);
      line-height: var(--text-7xl--line-height);
      font-family: var(--font-decorative);
      font-weight: var(--font-weight-extrabold);
    }
  }

  @layer utilities {
    :global(.work-bento-list) {
      margin-block: calc(var(--spacing) * -6) calc(var(--spacing) * 24);
      z-index: 10;
    }
  }
</style>
