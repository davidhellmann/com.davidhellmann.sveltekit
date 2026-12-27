import type { PreviewTokens } from "#lib/graphql/client.server.js";
import { getPhotosArchivePage } from "#lib/graphql/cms-content.js";
import { loadArchive } from "./load-archive.js";

export const loadPhotosPage = (page: string | undefined, tokens?: PreviewTokens) =>
  loadArchive(page, "/photos", async (window) => {
    const { photosEntry, ...list } = await getPhotosArchivePage(window, tokens);
    return photosEntry && { entry: photosEntry, ...list };
  });
