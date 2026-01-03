// import type { PaginationMeta } from "../types";

// export function buildPaginationMeta(args: {
//   page: number;
//   limit: number;
//   total: number;
// }): PaginationMeta {
//   const { page, limit, total } = args;

//   const totalPages = Math.max(1, Math.ceil(total / limit));
//   const hasPrev = page > 1;
//   const hasNext = page < totalPages;

//   return {
//     page,
//     limit,
//     total,
//     totalPages,
//     hasNext,
//     hasPrev,
//     nextPage: hasNext ? page + 1 : null,
//     prevPage: hasPrev ? page - 1 : null,
//   };
// }

// export function isPaginatedResult(x: unknown): x is {
//   items: unknown[];
//   total: number;
//   page: number;
//   limit: number;
// } {
//   if (!x || typeof x !== "object") return false;
//   return (
//     "items" in x &&
//     "total" in x &&
//     "page" in x &&
//     "limit" in x &&
//     Array.isArray((x as any).items) &&
//     typeof (x as any).total === "number" &&
//     typeof (x as any).page === "number" &&
//     typeof (x as any).limit === "number"
//   );
// }
