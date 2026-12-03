<script lang="ts">
  import type { ComponentProps } from "svelte";
  import type { WorkEntry } from "#lib/types/content.js";
  import LightboxWork from "#lib/components/modals/LightboxWork.svelte";
  import { resolveWorkMediaGroups, type WorkMediaGroup } from "./work-media";

  type WorkMediaProps = {
    compName?: string;
    entry?: WorkEntry;
  };

  const { compName = "WorkMedia", entry }: WorkMediaProps = $props();
  const mediaGroups = $derived(resolveWorkMediaGroups(entry));

  const getImages = (group: WorkMediaGroup): ComponentProps<typeof LightboxWork>["images"] =>
    group.images as ComponentProps<typeof LightboxWork>["images"];
</script>

{#if mediaGroups.length > 0}
  <div data-comp={compName} class="span-popout-lg stack-12">
    {#each mediaGroups as group (group.images
      .map((image) => image?.id)
      .filter(Boolean)
      .join("-"))}
      <LightboxWork images={getImages(group)} ratio={group.ratio} />
    {/each}
  </div>
{/if}
