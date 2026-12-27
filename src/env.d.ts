declare namespace App {
  interface Locals {
    /** Set when Craft opens a page in its preview. Then the page shows drafts and is never cached. */
    preview?: import("#lib/graphql/client.server.js").PreviewTokens;
  }
}
