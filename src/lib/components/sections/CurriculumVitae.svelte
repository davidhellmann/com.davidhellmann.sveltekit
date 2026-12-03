<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { CurriculumVitaeEntry } from "#lib/types/content.js";
  import CardCV from "#lib/components/cards/CV.svelte";

  type CurriculumVitaeProps = {
    compName?: string;
    className?: string;
    items: (CurriculumVitaeEntry | undefined)[];
  };

  let { compName = "CurriculumVitae", className, items, ...rest }: CurriculumVitaeProps = $props();
</script>

{#if items}
  <div class={cx("curriculum-vitae", className)} data-comp={compName} {...rest}>
    {#each items as item (item?.id)}
      {#if item && item.__typename === "block_curriculumVitae_Entry"}
        {#if item?.company?.[0]?.__typename === "page_company_Entry" && item.company?.[0]}
          <CardCV
            position={item?.position ?? ""}
            dateStart={item?.dateStart}
            dateEnd={item?.dateEnd}
            currentPosition={item?.currentPosition ?? false}
            company={item.company[0].title}
            companyUrl={item.company[0].hyperLink[0]?.url}
            location={item?.location}
            logoSvgCode={item.company[0].logoMonochrome[0]?.svgCode}
          />
        {/if}
      {/if}
    {/each}
  </div>
{/if}

<style>
  @layer components {
    .curriculum-vitae {
      display: flex;
      flex-direction: column;
      gap: var(--spacing);
    }
  }
</style>
