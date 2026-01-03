import type { Response } from "express";
import type { ApiErrorBody, ApiOk, ApiOkWithMeta } from "../types";

export function sendOk<T>(
  res: Response,
  data: T,
  status = 200
): Response<ApiOk<T>> {
  return res.status(status).json({ ok: true, data });
}

export function sendOkWithMeta<T, M extends Record<string, unknown>>(
  res: Response,
  data: T,
  meta: M,
  status = 200
): Response<ApiOkWithMeta<T, M>> {
  return res.status(status).json({ ok: true, data, meta });
}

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
