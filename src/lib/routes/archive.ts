/** Entries per page, the same for posts and photos. */
export const PAGE_SIZE = 24;

/** Reads the page number of an address. No number means the first page, anything but a positive number is not a page.
 * Five digits are more than any list will ever have, and Craft breaks on numbers that are too large. */
export const parsePage = (param: string | undefined): number | undefined => {
  if (param === undefined) return 1;
  return /^[1-9]\d{0,3}$/.test(param) ? Number(param) : undefined;
};

export const isPageParam = (param: string | undefined): boolean => /^\d+$/.test(param ?? "");

export const getWindow = (page: number) => ({ limit: PAGE_SIZE, offset: (page - 1) * PAGE_SIZE });

type ArchiveRequest = {
  /** The page as it stands in the address. */
  param: string | undefined;
  page: number;
  total: number;
  /** Address of the first page. */
  path: string;
};

/** `/blog/1` belongs to `/blog`, and a page behind the last one leads to the last one. */
export const getArchiveRedirect = ({
  param,
  page,
  total,
  path
}: ArchiveRequest): [path: string, status: 301 | 307] | undefined => {
  if (page === 1 && param !== undefined) return [path, 301];

  const totalPages = getTotalPages(total);
  if (totalPages > 0 && page > totalPages) return [totalPages === 1 ? path : `${path}/${totalPages}`, 307];
};

export const getTotalPages = (total: number): number => Math.ceil(total / PAGE_SIZE);
