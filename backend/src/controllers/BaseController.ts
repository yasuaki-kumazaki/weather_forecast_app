import type { NextFunction, Request, RequestHandler, Response } from "express";
import {
  // parsePagination,
  qFloat,
  qInt,
  qString,
  qStringArray,
} from "./helpers/query";
import { sendError, sendOk } from "./helpers/responses";
// import type { PaginatedOk } from "./types";

export abstract class BaseController {
  protected qString = qString;
  protected qInt = qInt;
  protected qFloat = qFloat;
  protected qStringArray = qStringArray;
  // protected parsePagination = parsePagination;

  protected ok = sendOk;
  protected fail = sendError;

  // protected paginated<T, F extends Record<string, unknown>>(
  //   res: Response,
  //   args: {
  //     items: T[];
  //     total: number;
  //     page: number;
  //     limit: number;
  //     filters: F;
  //   },
  //   status = 200
  // ) {
  //   const meta = buildPaginationMeta({
  //     page: args.page,
  //     limit: args.limit,
  //     total: args.total,
  //   });

  //   const body: PaginatedOk<T, F> = {
  //     ok: true,
  //     data: args.items,
  //     meta,
  //     filters: args.filters,
  //   };

  //   return sendPaginated(res, body, status);
  // }

  protected handler(
    fn: (req: Request, res: Response) => Promise<unknown> | unknown
  ): RequestHandler {
    return async (req: Request, res: Response, next: NextFunction) => {
      try {
        await fn(req, res);
      } catch (err) {
        next(err);
      }
    };
  }
}
