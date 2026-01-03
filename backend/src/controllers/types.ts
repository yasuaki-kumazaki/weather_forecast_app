export type ApiOk<T> = {
  ok: true;
  data: T;
};

export type ApiErrorBody = {
  ok: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
};

// export type PaginationMeta = {
//   page: number;
//   limit: number;
//   total: number;
//   totalPages: number;
//   hasNext: boolean;
//   hasPrev: boolean;
//   nextPage: number | null;
//   prevPage: number | null;
// };

// export type PaginatedOk<
//   T,
//   F extends Record<string, unknown> = Record<string, unknown>
// > = {
//   ok: true;
//   data: T[];
//   meta: PaginationMeta;
//   filters: F;
// };
