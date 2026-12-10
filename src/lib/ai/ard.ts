import { SITE_URL } from "#lib/ai/helpers.js";
import { PUBLIC_FEED_CACHE_HEADERS } from "#lib/server/cache-headers.js";

/**
 * Agentic Resource Discovery (ARD) manifest.
 *
 * Lighthouse's `ard-schema` audit fetches `/.well-known/ard.json` and checks
 * every entry for `identifier` (`urn:air:` URN), `displayName`, a media
 * `type`, exactly one of `url` / `data`, and 2–5 `representativeQueries`.
 * https://developer.chrome.com/docs/lighthouse/agentic-browsing/ard
 */
export type ArdEntry = {
  identifier: `urn:air:${string}`;
  displayName: string;
  type: string;
  url: string;
  description?: string;
  representativeQueries: string[];
};

export type ArdManifest = {
  entries: ArdEntry[];
};

const PUBLISHER = "davidhellmann.com";

export const ardManifest: ArdManifest = {
  entries: [
    {
      identifier: `urn:air:${PUBLISHER}:site:llms`,
      displayName: "David Hellmann — curated LLM index",
      type: "text/markdown",
      url: `${SITE_URL}/llms.txt`,
      description:
        "Curated Markdown entry point to the personal website of David Hellmann: about page, recent blog posts and selected work.",
      representativeQueries: [
        "Who is David Hellmann?",
        "What has David Hellmann written about recently?",
        "Which projects has David Hellmann worked on?"
      ]
    },
    {
      identifier: `urn:air:${PUBLISHER}:site:llms-full`,
      displayName: "David Hellmann — full LLM content index",
      type: "text/markdown",
      url: `${SITE_URL}/llms-full.txt`,
      description: "Complete Markdown index of every blog post and work project on davidhellmann.com.",
      representativeQueries: [
        "List all blog posts by David Hellmann",
        "Find David Hellmann's articles about design and engineering",
        "Show every work project in David Hellmann's portfolio"
      ]
    }
  ]
};

export const ardResponse = (): Response =>
  new Response(JSON.stringify(ardManifest, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...PUBLIC_FEED_CACHE_HEADERS
    }
  });
