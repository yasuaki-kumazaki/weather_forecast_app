import type { PaginationMeta } from "../types";

export function buildPaginationMeta(args: {
  page: number;
  limit: number;
  total: number;
}): PaginationMeta {
  const { page, limit, total } = args;

  const totalPages = Math.max(1, Math.ceil(total / limit));
  const hasPrev = page > 1;
  const hasNext = page < totalPages;

  return {
    page,
    limit,
    total,
    totalPages,
    hasNext,
    hasPrev,
    nextPage: hasNext ? page + 1 : null,
    prevPage: hasPrev ? page - 1 : null,
  };
}
