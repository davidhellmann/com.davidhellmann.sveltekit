<script lang="ts">
  import PageBand from "#lib/components/diary/PageBand.svelte";
  import type { PageProps } from "./$types";
  import StackBlog from "#lib/components/stacks/Blog.svelte";
  import DiaryOpener from "#lib/components/blog/DiaryOpener.svelte";
  import Seo from "#lib/components/seo/Seo.svelte";
  import { cleanTitle } from "#lib/components/blog/diary.js";
  import { jp } from "#lib/data/japanese.js";

  let { data }: PageProps = $props();

  const categoryEntry = $derived(data.categoryEntry);
  const entries = $derived(data.entries);
  const page = $derived(data.page);
  const entryCount = $derived(data.entryCount ?? 0);
  const totalPages = $derived(data.totalPages ?? 1);
  const title = $derived(cleanTitle(categoryEntry?.title) || "Category");
</script>

{#if categoryEntry?.seomatic}
  <Seo seo={categoryEntry.seomatic} />
{/if}

<PageBand>
  <DiaryOpener
    className="span-content"
    {title}
    jp={jp.category}
    kicker="Category · from the diary"
    runningSection={`Blog · ${title}`}
    runningJp={jp.blog}
    html={categoryEntry?.description}
    totalItems={entryCount}
    {page}
    {totalPages}
    backLink={{ href: "/blog", text: "All entries" }}
  />
</PageBand>

<StackBlog
  {entries}
  showPagination={true}
  paginationUri={`/${categoryEntry?.uri}`}
  totalItems={entryCount}
  {totalPages}
  {page}
  className="span-content"
/>
