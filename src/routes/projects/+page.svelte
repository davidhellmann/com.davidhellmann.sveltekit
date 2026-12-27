<script lang="ts">
  import type { PageProps } from "./$types";
  import Seo from "#lib/components/seo/Seo.svelte";
  import GridBentoProjects from "#lib/components/containers/GridBentoProjects.svelte";
  import { useSplitText } from "#lib/actions/action.splitText.js";

  let { data }: PageProps = $props();
  let projectsEntry = $derived(data.projectsEntry);
</script>

{#if projectsEntry?.seomatic}
  <Seo seo={projectsEntry.seomatic} />
{/if}

{#if projectsEntry?.customTitle}
  <h1 data-split-text class="heading span-content" use:useSplitText={{ direction: "fromTop" }}>
    {#each projectsEntry.customTitle.split("$") as line, index (`${line}-${index}`)}
      {#if index > 0}<br />{/if}
      {line}
    {/each}
  </h1>
{/if}

<GridBentoProjects className="projects-bento span-content" projects={data.projects} />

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
    :global(.projects-bento) {
      margin-block-end: calc(var(--spacing) * 24);
      z-index: 10;
    }
  }
</style>
