<script lang="ts">
  import type { PageProps } from "./$types";
  import Seo from "#lib/components/seo/Seo.svelte";
  import HeroWork from "#lib/components/heros/Work.svelte";
  import PrevNext from "#lib/components/navigation/PrevNext.svelte";
  import WorkMedia from "#lib/components/sections/WorkMedia.svelte";

  let { data }: PageProps = $props();
  const entry = $derived(data.entry);
</script>

{#if entry?.seomatic}
  <Seo seo={entry.seomatic} />
{/if}

<HeroWork {entry} plate={data.plate} />

<WorkMedia {entry} />

<PrevNext prev={entry?.prev} next={entry?.next} theme="work" className="span-content" />

<style>
  :global(.lg-container .lg-content) {
    top: 0 !important;
  }
</style>
