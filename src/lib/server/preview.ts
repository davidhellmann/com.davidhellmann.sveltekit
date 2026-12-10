import type { PreviewTokens } from "#lib/graphql/client.server.js";

export const PREVIEW_CACHE_CONTROL = "private, no-store";

/**
 * Reads Craft preview parameters from a request URL.
 *
 * Craft appends `token` plus either `x-craft-preview` (Preview button) or
 * `x-craft-live-preview` (Live Preview iframe) to the preview target URL.
 * Only `token` unlocks draft content, so without it the request is public.
 */
export function getPreviewTokens(url: URL): PreviewTokens | undefined {
  const token = url.searchParams.get("token");
  if (!token) return undefined;

  return {
    token,
    xCraftPreview: url.searchParams.get("x-craft-preview") ?? undefined,
    xCraftLivePreview: url.searchParams.get("x-craft-live-preview") ?? undefined
  };
}
