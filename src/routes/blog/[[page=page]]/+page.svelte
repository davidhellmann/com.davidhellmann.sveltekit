<script lang="ts">
  import PageBand from "#lib/components/diary/PageBand.svelte";
  import type { PageProps } from "./$types";
  import StackBlog from "#lib/components/stacks/Blog.svelte";
  import DiaryOpener from "#lib/components/blog/DiaryOpener.svelte";
  import Seo from "#lib/components/seo/Seo.svelte";
  import { cleanTitle } from "#lib/components/blog/diary.js";
  import { jp } from "#lib/data/japanese.js";

  let { data }: PageProps = $props();

  const blogEntry = $derived(data.blogEntry);
  const entries = $derived(data.entries);
  const page = $derived(data.page);
  const entryCount = $derived(data.entryCount ?? 0);
  const totalPages = $derived(data.totalPages ?? 1);
  /** The CMS title ("Writing about …") is the headline; "Blog" only as a fallback. */
  const title = $derived(cleanTitle(blogEntry?.customTitle) || "Blog");
</script>

{#if blogEntry?.seomatic}
  <Seo seo={blogEntry.seomatic} />
{/if}

<PageBand>
  <DiaryOpener
    className="span-content"
    {title}
    jp={jp.blog}
    kicker="Blog · notes on design & code"
    html={blogEntry?.description}
    illustration="chapter-blog"
    totalItems={entryCount}
    {page}
    {totalPages}
  />
</PageBand>

<StackBlog {entries} showPagination={true} totalItems={entryCount} {totalPages} {page} className="span-content" />
