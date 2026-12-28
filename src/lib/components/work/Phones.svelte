<script lang="ts">
  import BrowserBar from "#lib/components/media/BrowserBar.svelte";
  import Image from "#lib/components/media/Image.svelte";
  import type { ShowcaseRoom } from "#lib/work/showcase.js";

  type PhonesProps = {
    room: Extract<ShowcaseRoom, { type: "phones" }>;
    alt: string;
  };

  let { room, alt }: PhonesProps = $props();
</script>

<!-- A browser window narrows to a phone while the mobile pages pass through it. -->
<div
  class="scene"
  data-scene="phones"
  style:--count={room.images.length}
  style:--device-color={room.device.frame}
  style:--dot-color={room.device.dots}
>
  <div class="stage" data-part="stage">
    <div class="row ghost" aria-hidden="true">
      {#each room.images as image (image.id)}
        <div class="phone"><Image {image} decorative sizes="200px" /></div>
      {/each}
    </div>
    <div class="frame" aria-hidden="true"></div>
    <div class="bar" data-part="bar" aria-hidden="true"><BrowserBar /></div>
    <div class="window" data-part="window">
      <div class="row">
        {#each room.images as image (image.id)}
          <div class="phone" data-part="phone">
            <Image image={{ ...image, alt }} sizes="(min-width: 48rem) 20rem, 72vw" />
          </div>
        {/each}
      </div>
    </div>
  </div>
</div>

<style>
  @layer components {
    .scene {
      --phone-gap: calc(var(--spacing) * 6);
      --bar-color: transparent;
      --dot-gap: calc(var(--spacing) * 1.5);
      position: relative;

      @media (width >= 48rem) {
        --phone-gap: calc(var(--spacing) * 9);
      }
    }

    .stage {
      padding-block-start: var(--gap);
    }

    .window {
      overflow-x: auto;
      padding-inline: var(--side);
    }

    .row {
      display: flex;
      gap: var(--phone-gap);
      inline-size: max-content;
      margin-inline: auto;

      @media (width >= 48rem) {
        inline-size: auto;
        justify-content: center;
      }
    }

    .phone {
      flex: 0 1 20rem;
      inline-size: 72vw;
      padding: var(--phone-rim);
      border-radius: var(--phone-radius);
      background-color: var(--device-color);

      @media (width < 48rem) {
        flex: none;
        max-inline-size: 20rem;
      }
    }

    .phone :global(img) {
      display: block;
      border-radius: calc(var(--phone-radius) - var(--phone-rim));
    }

    .ghost,
    .frame,
    .bar {
      display: none;
    }

    @media (prefers-reduced-motion: no-preference) and (height >= 32.5rem) {
      :global(html.js .showcase:not([data-still])) .scene {
        /* 0 is the wide browser window, 1 the phone. Both are set by the scroll position. */
        --narrow: 0;
        --lane: 0;

        --page-ratio: 1.7787;
        --phone-width: min(
          20rem,
          72vw,
          (100svh - var(--free-top) - var(--free-bottom) - var(--bar-height) - var(--phone-rim)) / var(--page-ratio)
        );
        --phone-height: calc(var(--phone-width) * var(--page-ratio));
        --window-width: var(--device-width);
        --top: calc((var(--free-top) + 100svh - var(--free-bottom) - var(--phone-height)) / 2);

        --inner-width: calc(var(--window-width) + (var(--phone-width) - var(--window-width)) * var(--narrow));
        --side-inset: calc(50% - var(--inner-width) / 2);
        --rim: calc(var(--device-rim) + (var(--phone-rim) - var(--device-rim)) * var(--narrow));
        --rim-top: calc(var(--bar-height) + (var(--phone-rim) - var(--bar-height)) * var(--narrow));
        --radius: calc(var(--device-radius) + (var(--phone-radius) - var(--device-radius)) * var(--narrow));
        --radius-inner: calc(var(--radius) - var(--rim));

        /* On wide screens the window holds up to three whole pages, never a few pixels of one. */
        @media (width >= 48rem) {
          --step: calc(var(--phone-width) + var(--phone-gap));
          --visible: clamp(
            1,
            round(down, tan(atan2(calc(88vw + var(--phone-gap)), var(--step))), 1),
            min(3, var(--count))
          );
          --window-width: calc(var(--visible) * var(--step) - var(--phone-gap));
          --lane: calc((var(--visible) - 1) / 2);
        }

        block-size: calc(100lvh + var(--phone-height) * (0.5 + 0.42 * (var(--count) - 1)));

        .stage {
          position: sticky;
          inset-block-start: 0;
          block-size: 100lvh;
          padding: 0;
          overflow: clip;
          isolation: isolate;
        }

        .row {
          position: absolute;
          inset-block-start: var(--top);
          inset-inline-start: calc(50% - var(--phone-width) / 2);
          inline-size: max-content;
          justify-content: flex-start;
          margin: 0;
          transform: translateX(calc(var(--lane) * -1 * (var(--phone-width) + var(--phone-gap))));
          will-change: transform;
        }

        .phone {
          flex: none;
          inline-size: var(--phone-width);
          block-size: var(--phone-height);
          max-inline-size: none;
          padding: 0;
          overflow: clip;
          border-radius: 0;
          background: none;
        }

        .phone :global(img) {
          block-size: 100%;
          border-radius: 0;
        }

        .ghost {
          display: flex;
          opacity: 0.2;
        }

        .frame,
        .window {
          display: block;
          position: absolute;
          inset: 0;
          block-size: 100svh;
          padding: 0;
          overflow: visible;
        }

        .frame {
          background-color: var(--device-color);
          clip-path: inset(
            calc(var(--top) - var(--rim-top)) calc(var(--side-inset) - var(--rim))
              calc(100% - var(--top) - var(--phone-height) - var(--rim)) round var(--radius)
          );
        }

        .window {
          background-color: var(--surface);
          clip-path: inset(
            var(--top) var(--side-inset) calc(100% - var(--top) - var(--phone-height)) round
              calc(var(--radius-inner) * var(--narrow)) calc(var(--radius-inner) * var(--narrow)) var(--radius-inner)
              var(--radius-inner)
          );
        }

        .bar {
          display: block;
          position: absolute;
          inset-block-start: calc(var(--top) - var(--bar-height));
          inset-inline-start: calc(var(--side-inset) - var(--rim));
          inline-size: var(--window-width);
          opacity: calc(1 - 2.5 * var(--narrow));
        }
      }
    }
  }
</style>
