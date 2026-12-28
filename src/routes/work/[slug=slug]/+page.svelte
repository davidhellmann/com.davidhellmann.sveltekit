<script lang="ts">
  import type { PageProps } from "./$types";
  import Seo from "#lib/components/seo/Seo.svelte";
  import HeroWork from "#lib/components/heros/Work.svelte";
  import PrevNext from "#lib/components/navigation/PrevNext.svelte";
  import Showcase from "#lib/components/work/Showcase.svelte";
  import WorkMedia from "#lib/components/sections/WorkMedia.svelte";

  let { data }: PageProps = $props();
  const entry = $derived(data.entry);
</script>

{#if entry?.seomatic}
  <Seo seo={entry.seomatic} />
{/if}

{#if data.showcase}
  <!-- The scroll scenes belong to one project, so moving on to the next one starts them afresh. -->
  {#key entry.id}
    <Showcase {entry} showcase={data.showcase} />
  {/key}
{:else}
  <HeroWork
    headline={entry?.customTitle ?? entry?.title}
    description={entry?.projectDescription}
    postDate={entry?.postDate}
    workType={entry?.workType?.[0]?.title}
    client={entry?.client?.[0]?.title}
    agency={entry?.agency?.[0]?.title}
    colors={entry?.colors}
  />

  <WorkMedia {entry} />

  <PrevNext prev={entry?.prev} next={entry?.next} theme="work" className="span-content" />
{/if}

<style>
  :global(.lg-container .lg-content) {
    top: 0 !important;
  }
</style>
