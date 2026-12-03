<script lang="ts">
  import type { Hyperlink } from "#lib/types/content.js";
  import CtaWrapper from "#lib/components/blocks/CtaWrapper.svelte";
  import Headline from "#lib/components/text/Headline.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import Link from "#lib/components/text/Link.svelte";
  import IconSprite from "#lib/components/media/IconSprite.svelte";
  import type { HeroiconsIcons } from "#lib/types/heroicons-icons.js";
  import type { ComponentProps } from "svelte";

  type BlockCta = {
    compName?: string;
    headline?: string;
    description?: string;
    icon?: HeroiconsIcons;
    links: (Hyperlink | null | undefined)[];
  };

  const { compName = "BlockCta", headline, description, icon = "face-smile-outline", links }: BlockCta = $props();

  // Hyper 3 returns unavailable element links as null list items.
  const renderableLinks = $derived(
    links.filter((link): link is Hyperlink => Boolean(link?.url && "linkStyle" in link))
  );
</script>

{#if links}
  <CtaWrapper className="cta-block span-popout stack-space-24" {compName}>
    {#if headline}
      <Headline text={headline} />
    {/if}
    {#if description}
      <RichText html={description} />
    {/if}
    {#if links}
      <div class="cta-links stack-space-8 cq-container">
        {#each renderableLinks as link, index (index)}
          {#if "linkStyle" in link && link.url}
            <Link text={link.text} variant={link.linkStyle as ComponentProps<typeof Link>["variant"]} href={link.url} />
          {/if}
        {/each}
      </div>
    {/if}
    <IconSprite size={96} className="cta-icon no-space-y" {icon} />
  </CtaWrapper>
{/if}

<style>
  @layer components {
    .cta-links {
      display: flex;
      flex-direction: column;
      flex-wrap: wrap;
      gap: calc(var(--spacing) * 4);

      @media (width >= 30rem) {
        flex-direction: row;
      }
    }

    :global(.cta-block .cta-icon) {
      position: absolute;
      inset-inline-end: calc(var(--spacing) * 10);
      inset-block-start: calc(var(--spacing) * 10);
      opacity: 0.4;
    }
  }
</style>
