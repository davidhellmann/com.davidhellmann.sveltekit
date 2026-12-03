<script lang="ts">
  import type { PageProps } from "./$types";
  import StackBlog from "#lib/components/stacks/Blog.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import Seo from "#lib/components/seo/Seo.svelte";
  import { useSplitText } from "#lib/actions/action.splitText.js";

  let { data }: PageProps = $props();
  const entryCount = data.entryCount ?? 1;
  const totalPages = data.totalPages ?? 1;
  let blogEntry = $derived(data.blogEntry);
  let entries = $derived(data.entries);
  let page = $derived(data.page);
</script>

{#if blogEntry?.seomatic}
  <Seo seo={blogEntry.seomatic} />
{/if}

{#key page}
  {#if page === 1}
    {#if blogEntry?.customTitle}
      <h1 data-split-text class="heading span-content" use:useSplitText={{ direction: "fromTop" }}>
        {#each blogEntry.customTitle.split("$") as line, index (`${line}-${index}`)}
          {#if index > 0}<br />{/if}
          {line}
        {/each}
      </h1>
    {/if}
    {#if blogEntry?.description}
      <RichText
        className="blog-intro-text span-content is-zoomInDown"
        html={blogEntry.description}
        data-waypoint-target
      />
    {/if}
  {:else}
    <h1 data-split-text class="heading span-content" use:useSplitText={{ direction: "fromTop" }}>
      Page {page.toString()}
    </h1>
  {/if}
{/key}
<StackBlog
  {entries}
  showPagination={true}
  totalItems={entryCount}
  {totalPages}
  {page}
  className="blog-stack-wrap span-popout cq-container"
/>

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
    :global(.blog-intro-text) {
      font-size: var(--text-2xl);
      line-height: var(--text-2xl--line-height);

      @media (width >= 80rem) {
        grid-column: col-3 / col-10;
      }
    }

    :global(.blog-intro-text strong) {
      text-decoration-line: underline;
      text-decoration-style: wavy;
      text-decoration-thickness: 4px;
      text-decoration-color: var(--color-accent-purple-400);
    }

    :global(.blog-stack-wrap) {
      z-index: 10;
    }
  }
</style>
