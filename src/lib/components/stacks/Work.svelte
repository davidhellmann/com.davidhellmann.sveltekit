<script lang="ts">
  import type { BlogEntry, ContentLink, ContentSeo } from "#lib/types/content.js";
  import { cx } from "#lib/utils/classNames.js";
  import Pagination from "#lib/components/navigation/Pagination.svelte";
  import CardBlog from "#lib/components/cards/Blog.svelte";
  import { type ComponentProps } from "svelte";

  type Entry = ContentLink & BlogEntry & ContentSeo;

  type StackWorkProps = {
    compName?: string;
    className?: string;
    entries: Entry[];
    showPagination?: boolean;
    totalItems?: number;
    totalPages?: number;
    page?: number;
  };

  let {
    compName = "StackWork",
    className,
    entries,
    showPagination = true,
    totalItems,
    totalPages,
    page
  }: StackWorkProps = $props();

  const getCardMeta = (
    index: number,
    currentPage: number = 1
  ): {
    featured: boolean;
    theme: ComponentProps<typeof CardBlog>["theme"];
  } => {
    let featured = false;
    let theme: ComponentProps<typeof CardBlog>["theme"] = "default";
    if (currentPage === 1) {
      featured = index <= 2;
      if (index === 0) {
        theme = "high";
      } else if (index === 1) {
        theme = "middle";
      } else if (index === 2) {
        theme = "low";
      }
    }

    return {
      featured,
      theme
    };
  };
</script>

{#if entries}
  <div class={cx("stack-work", className)} data-comp={compName}>
    {#if showPagination && totalItems && totalPages && page && page > 1}
      <Pagination
        {totalItems}
        {totalPages}
        currentPage={page}
        yPosition="top"
        simple={true}
        uri="/blog"
        className="stack-work-top-pagination"
      />
    {/if}

    <ul class="stack-list" data-waypoint>
      {#each entries as entry, i (entry.id)}
        {#if entry?.__typename === "page_blogSingle_Entry"}
          {#if entry?.title && entry?.url && entry?.postDate && entry.category[0]?.title}
            {@const cardMeta = getCardMeta(i, page)}
            <li class="stack-item is-zoomInUp" data-featured={cardMeta.featured ? "" : undefined} data-waypoint-target>
              <CardBlog
                headline={entry.title}
                url={entry?.url}
                postDate={entry?.postDate}
                categoryTitle={entry.category[0].title}
                className="stack-card"
                theme={cardMeta.theme}
              />
            </li>
          {/if}
        {/if}
      {/each}
    </ul>

    {#if showPagination && totalItems && totalPages && totalPages > 1 && page}
      <Pagination {totalItems} {totalPages} currentPage={page} uri="/blog" />
    {/if}
  </div>
{/if}

<style>
  @layer components {
    .stack-work {
      container-type: inline-size;
    }

    .stack-list {
      display: grid;
      grid-template-columns: repeat(1, minmax(0, 1fr));
      gap: var(--spacing-fluid);

      @container (width >= 48rem) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      @container (width >= 72rem) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }

    .stack-item {
      grid-column: span 1 / span 1;

      &[data-featured] {
        @container (width >= 48rem) {
          grid-column: span 2 / span 2;
        }

        @container (width >= 72rem) {
          grid-column: span 3 / span 3;
        }
      }
    }
  }

  @layer utilities {
    .stack-work :global(.stack-work-top-pagination) {
      margin-block-start: calc(var(--spacing) * -32);
    }

    .stack-work :global(.stack-card) {
      block-size: 100%;
    }
  }
</style>
