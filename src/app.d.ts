// See https://kit.svelte.dev/docs/types#app
// for information about these interfaces
import type { PreviewTokens } from "#lib/graphql/client.server.js";

declare global {
  namespace App {
    // interface Error {}
    interface Locals {
      /** Craft preview tokens, set by the `preview` hook when the URL carries `?token=`. */
      preview?: PreviewTokens;
    }
    // interface PageData {}
    // interface PageState {}
    // interface Platform {}
  }
}

export {};
