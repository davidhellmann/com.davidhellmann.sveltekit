<script lang="ts">
  import Image from "#lib/components/media/Image.svelte";
  import type { ImageAsset } from "#lib/types/content.js";
  import type { ShowcaseRoom } from "#lib/work/showcase.js";
  import FlatDevice from "./FlatDevice.svelte";

  type PassageProps = {
    room: Extract<ShowcaseRoom, { type: "passage" }>;
    alt: string;
    /** The first passage grows out of an overview of these images. */
    overview?: ImageAsset[];
  };

  let { room, alt, overview = [] }: PassageProps = $props();

  const MOSAIC_FROM = 9;
  const MOSAIC_TILES = 36;

  const others = $derived(overview.filter((image) => image.id !== room.image.id));
  const isMosaic = $derived(others.length >= MOSAIC_FROM);
  const tiles = $derived(
    isMosaic ? Array.from({ length: MOSAIC_TILES }, (_, index) => others[index % others.length]) : others
  );
  const half = $derived(Math.floor(tiles.length / 2));
  const ratio = $derived(((room.image.height ?? 1) / (room.image.width ?? 1)) * (room.until / 100));
</script>

{#snippet tile(image: ImageAsset)}
  <div class="tile">
    <Image className="tile-image" {image} decorative focalPoint={[0.5, 0]} sizes={isMosaic ? "12vw" : "36vw"} />
  </div>
{/snippet}

<div
  class="scene"
  data-scene="passage"
  data-opening={overview.length ? "" : undefined}
  data-mosaic={isMosaic ? "" : undefined}
  style:--ratio={ratio}
  style:--count={overview.length || undefined}
>
  <div class="zoom" data-part="zoom"></div>
  <div class="stage" data-part="stage">
    {#if overview.length}
      <div class="field" data-part="field" aria-hidden="true">
        {#each tiles.slice(0, half) as image, index (index)}{@render tile(image)}{/each}
        <div class="slot">
          <Image
            className="tile-image"
            image={room.image}
            decorative
            focalPoint={[0.5, 0]}
            sizes="(min-width: 48rem) 36vw, 66vw"
          />
        </div>
        {#each tiles.slice(half) as image, index (index)}{@render tile(image)}{/each}
      </div>
    {/if}

    <div class="floor" data-part="floor"></div>
    <div class="ghost" data-part="ghost" aria-hidden="true">
      <Image image={room.image} decorative sizes="200px" />
    </div>

    <div class="focus" data-part="focus">
      <FlatDevice colors={room.device}>
        <div class="view" data-part="view">
          <div class="sheet" data-part="sheet">
            <Image
              image={{ ...room.image, alt }}
              lazy={!overview.length}
              fetchPriority={overview.length ? "high" : "auto"}
              sizes="(min-width: 100rem) 70rem, (min-width: 48rem) 70vw, 88vw"
            />
          </div>
        </div>
      </FlatDevice>
    </div>
  </div>
</div>

<style>
  @layer components {
    .scene {
      --view-ratio: 0.85;
      --field-height: min(111vw, 54svh);
      --slot-width: 66vw;
      --slot-height: calc(var(--field-height) * 0.85);
      position: relative;

      &[data-mosaic] {
        --field-gap: var(--spacing);
        --slot-width: calc((111vw - 4 * var(--field-gap)) * 3 / 5 + 2 * var(--field-gap));
        --slot-height: calc((var(--field-height) - 8 * var(--field-gap)) * 5 / 9 + 4 * var(--field-gap));
      }

      @media (width >= 48rem) {
        --view-ratio: 0.575;
        --field-height: min(39vw, 62svh, 42.5rem);
        --slot-width: min(calc(180vw / var(--count)), 72svh);

        &[data-mosaic] {
          --field-gap: min(0.63vw, 1svh);
          --slot-width: calc((107vw - 8 * var(--field-gap)) / 3 + 2 * var(--field-gap));
          --slot-height: calc((var(--field-height) - 4 * var(--field-gap)) * 3 / 5 + 2 * var(--field-gap));
        }
      }
    }

    .stage {
      position: relative;
      isolation: isolate;
      overflow: clip;
      padding-block-end: var(--gap);
      background-color: var(--surface);
    }

    .field {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: min(1.4vw, 1.25rem);
      block-size: var(--field-height);
      margin-block-end: var(--gap);

      [data-mosaic] & {
        display: grid;
        grid-template: repeat(9, minmax(0, 1fr)) / repeat(5, minmax(0, 1fr));
        align-items: stretch;
        gap: var(--field-gap);
        inline-size: 111%;
        margin-inline: -5.5%;

        @media (width >= 48rem) {
          grid-template: repeat(5, minmax(0, 1fr)) / repeat(9, minmax(0, 1fr));
          inline-size: 107%;
          margin-inline: -3.5%;
        }
      }
    }

    .tile,
    .slot {
      min-inline-size: 0;
      min-block-size: 0;
      overflow: clip;
    }

    .tile {
      flex: 0 0 44vw;
      block-size: 58%;
      opacity: 0.46;

      [data-mosaic] & {
        block-size: auto;

        /* The narrow mosaic has fewer free cells. */
        @media (width < 48rem) {
          &:nth-child(n + 32) {
            display: none;
          }
        }
      }

      @media (width >= 48rem) {
        flex-basis: min(calc(108vw / var(--count)), 56svh);
        block-size: 64%;
      }
    }

    .slot {
      flex: 0 0 var(--slot-width);
      block-size: var(--slot-height);

      [data-mosaic] & {
        grid-area: 3 / 2 / span 5 / span 3;
        block-size: auto;
      }

      @media (width >= 48rem) {
        [data-mosaic] & {
          grid-area: 2 / 4 / span 3 / span 3;
        }
      }
    }

    .scene :global(.tile-image) {
      block-size: 100%;
    }

    .focus {
      inline-size: 88vw;
      margin-inline: auto;

      @media (width >= 48rem) {
        inline-size: min(70vw, 70rem);
      }
    }

    .sheet {
      min-block-size: 0;
      overflow: clip;
      aspect-ratio: 1 / var(--ratio);
    }

    .zoom,
    .ghost {
      display: none;
    }

    .floor {
      position: absolute;
      inset: 60% 0 0;
      z-index: -2;
      background-color: var(--next);

      &::before {
        content: "";
        position: absolute;
        inset-inline: 0;
        inset-block-end: calc(100% - 1px);
        block-size: var(--cut);
        background-color: inherit;
        clip-path: var(--cut-shape);
        mask: var(--cut-mask);
      }
    }

    /* Everything that moves. Heights come from CSS alone, so the page keeps its length before and after hydration. */
    @media (prefers-reduced-motion: no-preference) and (height >= 32.5rem) {
      :global(html.js .showcase:not([data-still])) .scene {
        --view-width: min(
          var(--device-width),
          (100svh - var(--free-top) - var(--free-bottom) - var(--bar-height) - var(--device-rim)) / var(--view-ratio)
        );
        --view-height: calc(var(--view-width) * min(var(--view-ratio), var(--ratio)));
        --device-height: calc(var(--view-height) + var(--bar-height) + var(--device-rim));
        --center: calc((var(--free-top) + 100svh - var(--free-bottom)) / 2);
        --run: min(var(--view-width) * var(--ratio) - var(--view-height), 240svh);
        --zoom: 0svh;
        /* 0 is the size in the overview, 1 the full device. The scroll position sets it. */
        --grow: 1;
        --focus-width: calc(var(--view-width) + 2 * var(--device-rim));

        block-size: calc(100lvh + var(--zoom) + max(var(--run) / 1.6, 40svh));

        &[data-opening] {
          --zoom: 60svh;
          --grow: 0;
          margin-block-start: calc(var(--field-height) / 2 - var(--center));
        }

        .zoom {
          display: block;
          position: absolute;
          block-size: var(--zoom);
        }

        .stage {
          position: sticky;
          inset-block-start: 0;
          block-size: 100lvh;
          padding: 0;
        }

        .field {
          position: absolute;
          inset-block-start: calc(var(--center) - var(--field-height) / 2);
          inset-inline: 0;
          margin-block-end: 0;
        }

        .slot {
          visibility: hidden;
        }

        .focus {
          position: absolute;
          inset-block-start: calc(var(--center) - var(--device-height) / 2);
          inset-inline-start: calc(50% - var(--view-width) / 2 - var(--device-rim));
          inline-size: var(--focus-width);
          will-change: scale;
          /* tan(atan2()) divides two lengths. Without a script the device already waits in its overview size. */
          --start: min(
            tan(atan2(var(--slot-width), var(--focus-width))),
            tan(atan2(var(--slot-height), var(--device-height))),
            1
          );
          scale: calc(var(--start) + (1 - var(--start)) * var(--grow));
        }

        .view {
          block-size: var(--view-height);
          overflow: clip;
        }

        .sheet {
          max-block-size: calc(var(--view-height) + 240svh);
          inline-size: 100%;
          will-change: transform;
        }

        .ghost {
          display: block;
          position: absolute;
          z-index: -1;
          inset-block: 0;
          inset-inline-start: calc(50% - var(--view-width) / 2);
          inline-size: var(--view-width);
          opacity: 0;
          mask-image: linear-gradient(transparent 12%, black 30%, black 84%, transparent);
        }

        .floor {
          inset: 0 0 auto;
          block-size: 160%;
          transform: translateY(110lvh);
        }
      }
    }
  }
</style>
