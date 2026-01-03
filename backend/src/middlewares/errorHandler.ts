import { Prisma } from "@prisma/client";
import type { NextFunction, Request, Response } from "express";
import { ApiClientError } from "../api-clients/baseClient";
import { sendError } from "../controllers/helpers/responses";
import { ServiceError } from "../services/baseService";

function isPrismaKnownError(
  err: unknown
): err is Prisma.PrismaClientKnownRequestError {
  return err instanceof Prisma.PrismaClientKnownRequestError;
}

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) {
  // If headers already sent, delegate to Express default handler
  if (res.headersSent) return next(err);

  // Domain/service errors
  if (err instanceof ServiceError) {
    return sendError(res, err.code, err.message, err.status, err.details);
  }

  // External API client errors -> map to 5xx consistently
  if (err instanceof ApiClientError) {
    const status =
      err.statusCode === 401 || err.statusCode === 403
        ? 502
        : err.statusCode === 429
        ? 503
        : err.statusCode && err.statusCode >= 500
        ? 503
        : 503;

    return sendError(res, "UPSTREAM_ERROR", err.message, status, {
      upstreamStatus: err.statusCode,
    });
  }

  // Prisma errors -> avoid leaking internals
  if (isPrismaKnownError(err)) {
    // Example: unique constraint violation
    if (err.code === "P2002") {
      return sendError(res, "CONFLICT", "Database constraint violation.", 409);
    }
    return sendError(res, "DB_ERROR", "Database operation failed.", 500);
  }

  // Fallback
  console.error("[UNHANDLED_ERROR]", err);
  return sendError(res, "INTERNAL_ERROR", "Unexpected server error.", 500);
}
