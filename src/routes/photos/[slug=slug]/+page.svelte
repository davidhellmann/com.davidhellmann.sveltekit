<script lang="ts">
  import type { PageProps } from "./$types";
  import Seo from "#lib/components/seo/Seo.svelte";
  import HeroPhotos from "#lib/components/heros/Photos.svelte";
  import LightboxPhotos from "#lib/components/modals/LightboxPhotos.svelte";
  import PhotosIngredients from "#lib/components/photos/PhotosIngredients.svelte";
  import PrevNext from "#lib/components/navigation/PrevNext.svelte";
  import RunningHead from "#lib/components/diary/RunningHead.svelte";
  import { splitPhotoTitle } from "#lib/components/photos/photoTitle.js";
  import { getExifData } from "#lib/utils/getExifData.js";
  import { jp } from "#lib/data/japanese.js";

  let { data }: PageProps = $props();

  const entry = $derived(data.entry);
  const images = $derived(entry?.images ?? []);
  const headline = $derived(entry?.customTitle ?? entry?.title ?? "");
  const exifDataParsed = $derived(images.length > 0 ? getExifData(images) : undefined);
</script>

{#if entry?.seomatic}
  <Seo seo={entry.seomatic} />
{/if}

<RunningHead
  className="span-content"
  section={`Photos · ${splitPhotoTitle(headline).title}`}
  jp={jp.photoSet}
  folio={images.length}
  verso
/>

<HeroPhotos
  className="span-content"
  {headline}
  imageCount={images.length}
  exif={exifDataParsed}
  date={entry?.postDate}
  description={entry?.description}
/>

{#if images.length > 0}
  <LightboxPhotos {images} className="span-content" galleryId={entry.id || entry.slug} />
  <PhotosIngredients {images} className="span-content" />
{/if}

<PrevNext prev={entry?.prev} next={entry?.next} className="span-content" />
