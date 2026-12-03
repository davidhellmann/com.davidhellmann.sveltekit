<script lang="ts">
  import type { PageProps } from "./$types";
  import StackBlog from "#lib/components/stacks/Blog.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import Seo from "#lib/components/seo/Seo.svelte";
  import { splitTextIntoDivs } from "#lib/utils/splitTextIntoDivs.js";
  import { useWaypoint } from "#lib/actions/action.waypoint.js";
  import { useJumpingLetters } from "#lib/actions/action.jumpingLetters.js";

  let { data }: PageProps = $props();
  const entryCount = data.entryCount ?? 1;
  const totalPages = data.totalPages ?? 1;
  let categoryEntry = $derived(data.categoryEntry);
  let entries = $derived(data.entries);
  let page = $derived(data.page);

  let letters = $derived(splitTextIntoDivs(categoryEntry?.title, "is-blurInLeftDown", "$"));
</script>

{#if categoryEntry?.seomatic}
  <Seo seo={categoryEntry.seomatic} />
{/if}

{#if page === 1}
  {#if categoryEntry?.title}
    <div class="heading span-content is-zoomInDown" use:useWaypoint data-waypoint use:useJumpingLetters>
      <!-- eslint-disable-next-line svelte/no-at-html-tags -- letter markup from splitTextIntoDivs -->
      {@html letters}
    </div>
  {/if}
  {#if categoryEntry.description}
    <RichText
      className="blog-cat-intro span-content is-zoomInDown"
      html={categoryEntry.description}
      data-waypoint-target
    />
  {/if}
{:else}
  <div class="heading-paged span-content" use:useWaypoint data-waypoint>
    <!-- eslint-disable-next-line svelte/no-at-html-tags -- letter markup from splitTextIntoDivs -->
    {@html splitTextIntoDivs(`Page ${page.toString()}`, "is-blurInLeftDown")}
  </div>
{/if}
<StackBlog
  {entries}
  showPagination={true}
  paginationUri={`/${categoryEntry?.uri}`}
  totalItems={entryCount}
  {totalPages}
  {page}
  className="blog-cat-stack-wrap span-popout cq-container"
/>

<style>
  @layer components {
    .heading,
    .heading-paged {
      color: var(--color-neon-pink);
      font-family: var(--font-decorative);
      font-weight: var(--font-weight-extrabold);
      display: flex;
    }

    .heading {
      font-size: var(--text-6xl);
      line-height: var(--text-6xl--line-height);
      flex-wrap: wrap;
    }

    .heading-paged {
      font-size: var(--text-7xl);
      line-height: var(--text-7xl--line-height);
    }
  }

  @layer utilities {
    :global(.blog-cat-intro) {
      font-size: var(--text-2xl);
      line-height: var(--text-2xl--line-height);

      @media (width >= 80rem) {
        grid-column: col-3 / col-10;
      }
    }

    :global(.blog-cat-intro strong) {
      text-decoration-line: underline;
      text-decoration-style: wavy;
      text-decoration-thickness: 4px;
      text-decoration-color: var(--color-accent-purple-400);
    }

    :global(.blog-cat-stack-wrap) {
      z-index: 10;
    }
  }
</style>
