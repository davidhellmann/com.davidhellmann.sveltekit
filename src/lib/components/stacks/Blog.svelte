<script lang="ts">
  import type { BlogEntry } from "#lib/types/content.js";
  import { cx } from "#lib/utils/classNames.js";
  import Pagination from "#lib/components/navigation/Pagination.svelte";
  import CardBlog from "#lib/components/cards/Blog.svelte";
  import { type ComponentProps } from "svelte";
  import { useWaypoint } from "#lib/actions/action.waypoint.js";

  type StackBlogProps = {
    compName?: string;
    className?: string;
    entries: BlogEntry[];
    showPagination?: boolean;
    paginationUri?: string;
    totalItems?: number;
    totalPages?: number;
    page?: number;
  };

  let {
    compName = "StackBlog",
    className,
    entries,
    showPagination = true,
    paginationUri = "/blog",
    totalItems,
    totalPages,
    page
  }: StackBlogProps = $props();

  const getCardMeta = (
    index: number,
    currentPage: number = 1
  ): {
    featured: boolean;
    theme: ComponentProps<typeof CardBlog>["theme"];
    size: ComponentProps<typeof CardBlog>["size"];
  } => {
    let featured = false;
    let theme: ComponentProps<typeof CardBlog>["theme"] = "default";
    let size: ComponentProps<typeof CardBlog>["size"] = "default";
    if (currentPage === 1) {
      featured = index <= 2;
      if (index === 0) {
        theme = "high";
        size = "large";
      } else if (index === 1) {
        theme = "middle";
        size = "large";
      } else if (index === 2) {
        theme = "low";
        size = "large";
      }
    }

    return {
      featured,
      theme,
      size
    };
  };
</script>

{#if entries}
  <div class={cx("stack-blog", className)} data-comp={compName}>
    {#key page}
      <ul class="stack-list" use:useWaypoint data-waypoint>
        {#each entries as entry, i (entry.id)}
          {#if entry?.__typename === "page_blogSingle_Entry"}
            {#if entry?.title && entry?.url && entry?.postDate && entry.category[0]?.title}
              {@const cardMeta = getCardMeta(i, page)}
              <li
                class="stack-item is-zoomInUp"
                data-featured={cardMeta.featured ? "" : undefined}
                data-waypoint-target
              >
                <CardBlog
                  headline={entry.title}
                  url={entry?.url}
                  postDate={entry?.postDate}
                  categoryTitle={entry.category[0].title}
                  className="stack-card"
                  theme={cardMeta.theme}
                  size={cardMeta.size}
                />
              </li>
            {/if}
          {/if}
        {/each}
      </ul>
    {/key}

    {#if showPagination && totalItems && totalPages && totalPages > 1 && page}
      <Pagination {totalItems} {totalPages} currentPage={page} uri={paginationUri} />
    {/if}
  </div>
{/if}

<style>
  @layer components {
    .stack-blog {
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
    .stack-blog :global(.stack-card) {
      block-size: 100%;
    }
  }
</style>
