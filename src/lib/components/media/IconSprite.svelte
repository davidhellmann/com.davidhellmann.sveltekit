<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { HeroiconsIcons } from "#lib/types/heroicons-icons.js";

  type IconSets = "heroicons";
  type IconSize = 16 | 20 | 24 | 32 | 48 | 64 | 96 | 128 | "relative";

  type IconSpriteProps = {
    compName?: string;
    className?: string;
    icon?: HeroiconsIcons;
    iconSet?: IconSets;
    size?: IconSize;
  };

  const {
    compName = "IconSprite",
    className,
    icon: iconName,
    iconSet = "heroicons",
    size = 20
  }: IconSpriteProps = $props();
</script>

{#if iconName}
  <svg
    data-icon-name={iconName}
    data-comp={compName}
    data-size={size}
    class={cx("icon-sprite", className)}
    aria-hidden="true"
  >
    <use xlink:href={`/icons/sprites/${iconSet}/sprite.svg#${iconName}`} />
  </svg>
{/if}

<style>
  @layer components {
    .icon-sprite {
      display: inline-flex;

      &[data-size="16"] {
        inline-size: 1rem;
        block-size: 1rem;
      }

      &[data-size="20"] {
        inline-size: 1.25rem;
        block-size: 1.25rem;
      }

      &[data-size="24"] {
        inline-size: 1.5rem;
        block-size: 1.5rem;
      }

      &[data-size="32"] {
        inline-size: 2rem;
        block-size: 2rem;
      }

      &[data-size="48"] {
        inline-size: 3rem;
        block-size: 3rem;
      }

      &[data-size="64"] {
        inline-size: 4rem;
        block-size: 4rem;
      }

      &[data-size="96"] {
        inline-size: 6rem;
        block-size: 6rem;
      }

      &[data-size="128"] {
        inline-size: 8rem;
        block-size: 8rem;
      }

      &[data-size="relative"] {
        --size: 1.65cap;
        inline-size: var(--size);
        block-size: var(--size);
        flex-basis: var(--size);
      }
    }
  }
</style>
