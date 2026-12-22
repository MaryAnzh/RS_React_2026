export type PaginationItem = number | 'ellipsis';

const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, index) => from + index);

const getWindow = (page: number, totalPages: number): number[] => {
  if (page <= 5) return range(1, Math.min(5, totalPages));
  if (page >= totalPages - 4) return range(Math.max(1, totalPages - 4), totalPages);

  return [page - 1, page, page + 1];
};

export const getPaginationItems = (page: number, totalPages: number): PaginationItem[] => {
  if (totalPages < 1) return ['ellipsis'];

  const pages = [...new Set([1, totalPages, ...getWindow(page, totalPages)])].toSorted(
    (a, b) => a - b,
  );

  return pages.flatMap((value, index): PaginationItem[] => {
    const prev = pages[index - 1];
    if (prev === undefined || value - prev === 1) return [value];
    if (value - prev === 2) return [prev + 1, value];
    return ['ellipsis', value];
  });
};
