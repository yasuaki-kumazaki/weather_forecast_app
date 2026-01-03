import type { NextFunction, Request, RequestHandler, Response } from "express";
import { qFloat, qInt, qString, qStringArray } from "./helpers/query";
import { sendError, sendOk, sendOkWithMeta } from "./helpers/responses";

export abstract class BaseController {
  protected qString = qString;
  protected qInt = qInt;
  protected qFloat = qFloat;
  protected qStringArray = qStringArray;

  protected ok = sendOk;
  protected okWithMeta = sendOkWithMeta;
  protected fail = sendError;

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
