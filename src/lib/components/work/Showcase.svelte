<script lang="ts">
  import { useLightbox } from "#lib/actions/action.lightbox.js";
  import { useWorkScenes } from "#lib/actions/action.workScenes.js";
  import Image from "#lib/components/media/Image.svelte";
  import PrevNext from "#lib/components/navigation/PrevNext.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import type { ImageAsset, WorkEntry } from "#lib/types/content.js";
  import { formatDate, toDateTimeString } from "#lib/utils/date.js";
  import { isPhoneImage, type WorkShowcase } from "#lib/work/showcase.js";
  import FlatDevice from "./FlatDevice.svelte";
  import Passage from "./Passage.svelte";
  import Phones from "./Phones.svelte";

  type ShowcaseProps = {
    compName?: string;
    entry: WorkEntry;
    showcase: WorkShowcase;
  };

  let { compName = "WorkShowcase", entry, showcase }: ShowcaseProps = $props();

  const postDate = $derived(toDateTimeString(entry.postDate));
  const client = $derived(entry.client?.[0]?.title);
  const credits = $derived(
    [client === showcase.title ? undefined : client, entry.agency?.[0]?.title ?? entry.workType?.[0]?.title].filter(
      Boolean
    )
  );
  const areas = $derived(
    (entry.workAreas ?? [])
      .map((area) => area?.title)
      .filter(Boolean)
      .join(", ")
  );

  const website = $derived.by(() => {
    const href = entry.projectLink?.[0]?.url;
    if (!href || !/^https?:\/\//.test(href) || !URL.canParse(href)) return undefined;
    return { href, label: new URL(href).hostname.replace(/^www\./, "") };
  });

  const longestWord = $derived(Math.max(...showcase.title.split(" ").map((word) => word.length)));

  const describe = (image: ImageAsset, caption?: string) =>
    image.alt || `${showcase.title}, ${caption ?? (isPhoneImage(image) ? "mobile view" : "website view")}`;

  const lightboxItems = $derived(
    showcase.images.map((image) => ({
      src: image.url,
      thumb: image.srcset?.split(" ")[0] || image.url,
      width: image.width?.toString()
    }))
  );
</script>

<div
  class="showcase"
  data-comp={compName}
  data-edge={showcase.edge}
  style:--surface={showcase.opening.background}
  style:--ink={showcase.opening.ink}
  use:useWorkScenes
>
  <header class="intro">
    <div class="facts">
      <p class="credits">
        {#if postDate}<time datetime={postDate}>{formatDate(postDate, "YYYY")}</time>{/if}
        {#each credits as credit (credit)}<span>{credit}</span>{/each}
      </p>
      {#if areas}<p class="areas">{areas}</p>{/if}
      {#if website}<a href={website.href} target="_blank" rel="noreferrer">{website.label}</a>{/if}
    </div>
    <h1 style:--letters={showcase.title.length + 1} style:--longest={longestWord + 1}>
      {showcase.title}<span style:color={showcase.dot} aria-hidden="true">.</span>
    </h1>
  </header>

  {#each showcase.rooms as room, index (index)}
    <section
      class="room"
      data-room={room.type}
      data-display={room.type === "statement" && !room.copy ? "" : undefined}
      style:--surface={room.surface.background}
      style:--ink={room.surface.ink}
      style:--next={room.next}
    >
      {#if room.type === "passage"}
        <Passage {room} alt={describe(room.image)} overview={index === 0 ? showcase.images : []} />
      {:else}
        {#if room.type === "phones"}
          <Phones {room} alt={`${showcase.title}, mobile view`} />
        {/if}

        <div class="content">
          <div class="copy">
            {#if room.type !== "text"}<h2>{room.title}</h2>{/if}
            {#if room.type === "statement" && room.lead}<p class="lead">{room.lead}</p>{/if}
            {#if room.copy}<RichText className="showcase-text" html={room.copy} />{/if}
          </div>

          {#if room.type === "statement" && room.image}
            <FlatDevice colors={room.device}>
              <Image image={{ ...room.image, alt: describe(room.image) }} sizes="(min-width: 48rem) 42vw, 88vw" />
            </FlatDevice>
          {/if}

          {#if room.type === "comparison"}
            <div class="comparison">
              {#each room.images as { asset, caption } (asset.id)}
                <figure>
                  <FlatDevice colors={room.device}>
                    <div class="excerpt" data-scene="pan">
                      <Image
                        image={{ ...asset, alt: describe(asset, caption) }}
                        sizes="(min-width: 48rem) 42vw, 88vw"
                      />
                    </div>
                  </FlatDevice>
                  {#if caption}<figcaption>{caption}</figcaption>{/if}
                </figure>
              {/each}
            </div>
          {/if}
        </div>
        <div class="edge"></div>
      {/if}
    </section>
  {/each}

  <section
    class="room"
    data-room="album"
    style:--surface={showcase.album.background}
    style:--ink={showcase.album.ink}
    aria-label="Images and more projects"
  >
    <div class="content">
      {#if showcase.images.length}
        <h2>{showcase.images.length === 1 ? "The image" : `All ${showcase.images.length} images`}</h2>
        <ul
          class="album"
          style:--columns={Math.min(7, showcase.images.length)}
          use:useLightbox={{ items: lightboxItems, className: "is-dark" }}
        >
          {#each showcase.images as image, index (image.id)}
            <li data-phone={isPhoneImage(image) ? "" : undefined}>
              <button type="button" aria-label="Open image {index + 1} of {showcase.images.length}">
                <Image
                  className="album-image"
                  {index}
                  image={{ ...image, alt: "" }}
                  focalPoint={[0.5, 0]}
                  sizes="(min-width: 48rem) {Math.round(84 / Math.min(7, showcase.images.length))}vw, 30vw"
                />
              </button>
            </li>
          {/each}
        </ul>
      {/if}
      <PrevNext prev={entry.prev} next={entry.next} theme="project" />
    </div>
  </section>
</div>

<style>
  @layer components {
    .showcase {
      --side: max(5vw, (100vw - 75rem) / 2);
      --gap: clamp(4rem, 8vw, 8rem);

      /* What the fixed site navigation leaves free for a device: it sits at the bottom on phones, on top elsewhere. */
      --free-top: calc(var(--spacing) * 6);
      --free-bottom: calc(var(--spacing) * 30);

      --device-width: 88vw;
      --device-rim: calc(var(--spacing) * 0.75);
      --device-radius: var(--radius-xl);
      --bar-height: calc(var(--spacing) * 6);
      --phone-rim: calc(var(--spacing) * 2);
      --phone-radius: calc(var(--spacing) * 8);

      --cut: 0px;
      --cut-shape: none;
      --cut-mask: none;

      --focus-outline-color: currentColor;

      color: var(--ink);
      background-color: var(--surface);
      hyphens: manual;

      @media (width >= 48rem) {
        --side: max(6vw, (100vw - 75rem) / 2);
        --free-top: calc(var(--spacing) * 34);
        --free-bottom: calc(var(--spacing) * 9);
        --device-width: min(70vw, 70rem);
        --device-rim: var(--spacing);
        --bar-height: calc(var(--spacing) * 8);
      }

      &[data-edge="slope"] {
        --cut: 7vw;
        --cut-shape: polygon(0 0, 100% 100%, 0 100%);
      }

      &[data-edge="teeth"] {
        --cut: clamp(0.625rem, 1.25vw, 1.25rem);
        --cut-mask: conic-gradient(from 135deg at top, black 90deg, transparent 0) 50% 0 / calc(2 * var(--cut)) 100%;
      }

      & :is(h1, h2) {
        font-family: var(--font-decorative);
        font-weight: var(--font-weight-black);
        text-wrap: balance;
      }
    }

    .intro {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column-reverse;
      align-items: center;
      gap: calc(var(--spacing) * 6);
      padding: calc(var(--spacing) * 32) var(--side) calc(var(--spacing) * 10);
      text-align: center;

      @media (width >= 48rem) {
        flex-direction: column;
        gap: calc(var(--spacing) * 4);
        padding-block: calc(var(--spacing) * 32 + clamp(3.5rem, 10svh, 7rem)) 0;
      }

      & h1 {
        /* One line on wide screens, on phones only the longest word has to fit. */
        font-size: min(17vw, 88vw / (var(--longest) * 0.56));
        line-height: 0.95;

        @media (width >= 48rem) {
          display: flow-root;
          inline-size: max-content;
          max-inline-size: 92vw;
          padding-block: 0.12em 0.2em;
          font-size: min(15vw, 26svh, 16rem, 86vw / (var(--letters) * 0.53));
        }
      }
    }

    .facts {
      display: grid;
      grid-template-columns: 1fr auto;
      align-items: center;
      gap: calc(var(--spacing) * 3) calc(var(--spacing) * 4);
      inline-size: 100%;
      font-family: var(--font-mono);
      font-size: var(--text-xs);
      font-weight: var(--font-weight-semibold);
      line-height: var(--leading-snug);

      @media (width >= 48rem) {
        grid-template-columns: 1fr 1.7fr 1fr;
        font-size: clamp(0.8125rem, 1.1vw, 1rem);
      }

      & a {
        justify-self: end;
        color: inherit;
        text-decoration: underline;
        text-decoration-thickness: 1px;
        text-underline-offset: 0.2em;
      }

      & a:hover {
        text-decoration-thickness: 2px;
      }
    }

    .credits {
      display: flex;
      flex-wrap: wrap;
      gap: 0 1.5em;
      text-align: start;
    }

    .areas {
      grid-row: 2;
      grid-column: 1 / -1;
      font-family: var(--font-decorative);
      font-size: var(--text-sm);
      font-weight: var(--font-weight-medium);
      text-wrap: balance;

      @media (width >= 48rem) {
        grid-area: 1 / 2;
        font-size: clamp(1rem, 1.4vw, 1.25rem);
      }
    }

    .room {
      position: relative;
      color: var(--ink);
      background-color: var(--surface);

      & h2 {
        font-size: clamp(2.5rem, 5.7vw, 6.5rem);
        line-height: 1;
      }
    }

    .content {
      padding: var(--gap) var(--side) calc(var(--gap) + var(--cut));
    }

    .edge {
      position: absolute;
      inset-inline: 0;
      inset-block-end: -1px;
      block-size: calc(var(--cut) + 1px);
      background-color: var(--next);
      clip-path: var(--cut-shape);
      mask: var(--cut-mask);
    }

    [data-edge="straight"] .edge {
      display: none;
    }

    .copy {
      display: grid;
      gap: calc(var(--spacing) * 7) 6vw;
      align-items: start;

      @media (width >= 48rem) {
        grid-template-columns: 1fr 1.2fr;

        [data-room="statement"] &,
        [data-room="text"] & {
          grid-template-columns: 1fr;
        }
      }
    }

    [data-room="statement"] > .content {
      display: grid;
      align-items: center;
      gap: calc(var(--spacing) * 10) 5vw;

      &:has(> :global(.flat-device)) {
        @media (width >= 48rem) {
          grid-template-columns: 1fr 1.1fr;
        }
      }
    }

    [data-display] {
      text-align: center;

      & h2 {
        max-inline-size: 9em;
        margin-inline: auto;
        font-size: clamp(3rem, 9.4vw, 9.5rem);
        line-height: 0.94;
      }
    }

    .lead {
      max-inline-size: 26em;
      margin-inline: auto;
      font-size: clamp(1.5rem, 2.5vw, 2.75rem);
      font-weight: var(--font-weight-semibold);
      line-height: 1.27;
      text-wrap: balance;
    }

    .comparison {
      display: grid;
      gap: calc(var(--spacing) * 10) 2vw;
      margin-block-start: calc(var(--gap) * 0.75);

      @media (width >= 48rem) {
        grid-template-columns: 1fr 1fr;
        margin-inline: -3vw;
      }
    }

    .excerpt {
      aspect-ratio: 4 / 3;
      min-block-size: 0;
      overflow: clip;
    }

    figcaption {
      margin-block-start: calc(var(--spacing) * 4);
      font-family: var(--font-mono);
      font-size: var(--text-sm);
      text-align: center;
    }

    [data-room="album"] {
      & .content {
        display: flow-root;
        padding-block-end: 0;
      }

      & h2 {
        margin-block-end: 0.8em;
        font-size: clamp(2.25rem, 4.5vw, 4.5rem);
        text-align: center;
      }
    }

    .album {
      display: grid;
      grid-template-columns: repeat(min(3, var(--columns)), minmax(0, 1fr));
      gap: clamp(0.375rem, 0.9vw, 1rem);
      padding: 0;
      list-style: none;

      @media (width >= 48rem) {
        grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      }

      & li {
        aspect-ratio: 3 / 2;
      }

      & li[data-phone] {
        aspect-ratio: 375 / 667;
      }

      & button {
        display: block;
        inline-size: 100%;
        block-size: 100%;
        padding: 0;
        overflow: clip;
        border: 0;
        border-radius: var(--radius-sm);
        /* Keeps pages in the colour of the room visible. */
        box-shadow: 0 0 0 1px color-mix(in oklch, currentColor 15%, transparent);
        background: none;
        color: inherit;
        cursor: zoom-in;
      }

      & button:hover {
        opacity: 0.8;
      }
    }
  }

  @layer utilities {
    .showcase :global(.showcase-text) {
      max-inline-size: 54ch;
      font-size: clamp(1.125rem, 1.55vw, 1.5rem);
      line-height: 1.57;
      text-wrap: pretty;
    }

    .showcase :global(.showcase-text a) {
      color: inherit;
      text-decoration: underline;
      text-decoration-thickness: 1px;
      text-underline-offset: 0.2em;
    }

    .showcase :global(.showcase-text a:hover) {
      text-decoration-thickness: 2px;
    }

    .showcase :global(.album-image) {
      block-size: 100%;
    }
  }
</style>
