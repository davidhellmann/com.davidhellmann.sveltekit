import { getArchiveRedirect, getTotalPages, getWindow, parsePage } from "./archive.js";

type Window = ReturnType<typeof getWindow>;
type Counted = { entryCount: number };

export type ArchivePosition = { page: number; totalPages: number; total: number; path: string };

type Archive<T> = { redirect: [path: string, status: 301 | 307] } | { data: T; position: ArchivePosition };

/** Loads one page of a list. Returns nothing when the address is not a page, and a redirect when it has a better one. */
export const loadArchive = async <T extends Counted>(
  param: string | undefined,
  path: string,
  load: (window: Window) => Promise<T | undefined>
): Promise<Archive<T> | undefined> => {
  const page = parsePage(param);
  const data = page && (await load(getWindow(page)));
  if (!data) return undefined;

  const total = data.entryCount;
  const redirect = getArchiveRedirect({ param, page, total, path });
  return redirect ? { redirect } : { data, position: { page, total, totalPages: getTotalPages(total), path } };
};
