<script lang="ts">
  import type { ComponentProps } from "svelte";
  import type { WorkEntry } from "#lib/types/content.js";
  import { cx } from "#lib/utils/classNames.js";
  import { useWaypoint } from "#lib/actions/action.waypoint.js";
  import LightboxWork from "#lib/components/modals/LightboxWork.svelte";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import { jp } from "#lib/data/japanese.js";
  import { formatPlateNumber } from "#lib/components/work/work-recipe.js";
  import { numberWorkMediaGroups, resolveWorkMediaGroups, type WorkMediaGroup } from "./work-media";

  /** The project media as numbered book plates ("The handiwork" 手仕事). */
  type WorkMediaProps = {
    compName?: string;
    className?: string;
    entry?: WorkEntry;
  };

  const { compName = "WorkMedia", className, entry }: WorkMediaProps = $props();
  const mediaGroups = $derived(numberWorkMediaGroups(resolveWorkMediaGroups(entry)));
  const plateCount = $derived(mediaGroups.reduce((count, group) => count + group.images.length, 0));

  const getImages = (group: WorkMediaGroup): ComponentProps<typeof LightboxWork>["images"] =>
    group.images as ComponentProps<typeof LightboxWork>["images"];
</script>

{#if mediaGroups.length > 0}
  <section data-comp={compName} class={cx("work-media span-content", className)} aria-labelledby="work-media-title">
    <header class="media-head">
      <SectionTitle id="work-media-title" tag="h2" title="The handiwork" jp={jp.craft} size="md" />
      <p class="media-count">
        <span class="sr-only">{plateCount} {plateCount === 1 ? "image" : "images"}, select one to enlarge</span>
        <span aria-hidden="true">Plates 01 — {formatPlateNumber(plateCount)}</span>
      </p>
    </header>

    <!-- Keyed per project: the waypoint holder must re-arm on prev/next navigation. -->
    {#key entry?.id}
      <div class="media-groups" use:useWaypoint={{ staggeringDelay: 80 }} data-waypoint>
        {#each mediaGroups as group (group.images
          .map((image) => image?.id)
          .filter(Boolean)
          .join("-"))}
          <div class="is-fadeIn" data-waypoint-target>
            <LightboxWork
              images={getImages(group)}
              ratio={group.ratio}
              firstPlate={group.firstPlate}
              showCaption={group.showCaption ?? true}
            />
          </div>
        {/each}
      </div>
    {/key}
  </section>
{/if}

<style>
  @layer components {
    .work-media {
      display: grid;
      gap: clamp(2.5rem, 5vw, 4.5rem);
    }

    .media-head {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 1rem 2rem;
      padding-block-end: 1rem;
      border-block-end: var(--rule-thin) solid var(--color-ink);
    }

    .media-count {
      font-size: var(--text-sm);
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }

    .media-groups {
      display: grid;
      gap: clamp(3.5rem, 7vw, 7rem);
    }
  }
</style>
