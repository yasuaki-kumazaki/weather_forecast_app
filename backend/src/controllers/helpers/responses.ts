import type { Response } from "express";
import type { ApiErrorBody, ApiOk } from "../types";

export function sendOk<T>(
  res: Response,
  data: T,
  status = 200
): Response<ApiOk<T>> {
  return res.status(status).json({ ok: true, data });
}

// export function sendPaginated<T, F extends Record<string, unknown>>(
//   res: Response,
//   payload: PaginatedOk<T, F>,
//   status = 200
// ): Response<PaginatedOk<T, F>> {
//   return res.status(status).json(payload);
// }

export function sendError(
  res: Response,
  code: string,
  message: string,
  status = 400,
  details?: unknown
): Response<ApiErrorBody> {
  return res.status(status).json({
    ok: false,
    error: { code, message, details },
  });
}
