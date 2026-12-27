/** Page numbers to show, with 0 where a gap is: the first, the last and everything next to the current one. */
export const getPageNumbers = (page: number, totalPages: number): number[] => {
  const wanted = new Set([1, page - 1, page, page + 1, totalPages]);
  if (page < 3) [2, 3].forEach((n) => wanted.add(n));
  if (page > totalPages - 2) [totalPages - 1, totalPages - 2].forEach((n) => wanted.add(n));

  const numbers = [...wanted].filter((n) => n >= 1 && n <= totalPages).toSorted((a, b) => a - b);
  return numbers.flatMap((n, i) => (i > 0 && n - (numbers[i - 1] ?? n) > 1 ? [0, n] : [n]));
};
