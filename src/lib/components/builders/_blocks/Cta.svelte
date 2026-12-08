<script lang="ts">
  import type { Hyperlink } from "#lib/types/content.js";
  import CtaWrapper from "#lib/components/blocks/CtaWrapper.svelte";
  import Headline from "#lib/components/text/Headline.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import Link from "#lib/components/text/Link.svelte";
  import InkRule from "#lib/components/diary/InkRule.svelte";
  import type { ComponentProps } from "svelte";

  type BlockCta = {
    compName?: string;
    headline?: string;
    description?: string;
    links: (Hyperlink | null | undefined)[];
  };

  const { compName = "BlockCta", headline, description, links }: BlockCta = $props();

  type LinkVariant = ComponentProps<typeof Link>["variant"];
  const variants = new Set<LinkVariant>(["primary", "secondary", "outline", "inline"]);

  // Hyper 3 returns unavailable element links as null list items.
  const renderableLinks = $derived(
    links.filter((link): link is Hyperlink => Boolean(link?.url && "linkStyle" in link))
  );

  const toVariant = (style: unknown, index: number): LinkVariant =>
    variants.has(style as LinkVariant) ? (style as LinkVariant) : index === 0 ? "primary" : "secondary";
</script>

{#if renderableLinks.length > 0 || headline}
  <div data-comp={compName} data-width="full">
    <CtaWrapper className="cta-block">
      <InkRule weight="thick" className="cta-rule" />
      {#if headline}
        <Headline text={headline} family="display" preset="h2" className="cta-headline" />
      {/if}
      {#if description}
        <RichText html={description} className="cta-text" />
      {/if}
      {#if renderableLinks.length > 0}
        <div class="cta-links">
          {#each renderableLinks as link, index (index)}
            {#if "linkStyle" in link && link.url}
              <Link text={link.text} variant={toVariant(link.linkStyle, index)} href={link.url} />
            {/if}
          {/each}
        </div>
      {/if}
    </CtaWrapper>
  </div>
{/if}

<style>
  @layer components {
    .cta-links {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
  }

  @layer utilities {
    :global(.cta-block .cta-rule) {
      inline-size: min(9rem, 40%);
    }

    :global(.cta-block .cta-headline) {
      overflow-wrap: anywhere;
    }

    :global(.cta-block .cta-text) {
      font-size: var(--text-lg);
      line-height: var(--leading-snug);
    }
  }
</style>
