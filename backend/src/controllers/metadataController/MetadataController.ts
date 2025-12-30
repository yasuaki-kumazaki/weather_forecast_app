import type { Request, Response } from "express";
import { BaseController } from "../BaseController";
// import { isPaginatedResult } from "../helpers/pagination";
import { MetadataService } from "./types";

export class MetadataController extends BaseController {
  constructor(private readonly metadataService: MetadataService) {
    super();
  }

  /**
   * GET /metadata/weather-parameters
   * Query:
   *  - q?: string (optional prefix filter)
   *  - page?: number
   *  - limit?: number
   *
   * Returns paginated list of active weather parameters.
   * Filters are echoed back in `filters`.
   */
  listWeatherParameters = this.handler(async (req: Request, res: Response) => {
    // const { page, limit } = this.parsePagination(req);
    // const q = this.qString(req, "q")?.trim().toLocaleLowerCase();
    // const query: MetadataQuery = {
    //   q,
    //   page,
    //   limit,
    // };
    // Repo returns all active params
    const result = await this.metadataService.getWeatherParameters();

    // if (isPaginatedResult(result)) {
    //   this.paginated(res, {
    //     items: result.items,
    //     total: result.total,
    //     page: result.page,
    //     limit: result.limit,
    //     filters: { q: q || undefined },
    //   });
    //   return;
    // }

    this.ok(res, result);
  });

  /**
   * GET /metadata/admin-regions
   * Query:
   *  - q?: string (optional prefix filter)
   *  - page?: number
   *  - limit?: number
   *
   * Returns paginated list of admin regions.
   * Filters are echoed back in `filters`.
   */
  listAdminRegions = this.handler(async (req: Request, res: Response) => {
    // const { page, limit } = this.parsePagination(req);
    // const q = this.qString(req, "q")?.trim().toLocaleLowerCase();
    // const query: MetadataQuery = {
    //   q,
    //   page,
    //   limit,
    // };

    const result = await this.metadataService.getAdminRegions();

    // if (isPaginatedResult(result)) {
    //   this.paginated(res, {
    //     items: result.items,
    //     total: result.total,
    //     page: result.page,
    //     limit: result.limit,
    //     filters: { q: q || undefined },
    //   });
    //   return;
    // }

    this.ok(res, result);
  });

  /**
   * GET /metadata/postal-regions
   * Query:
   *  - q?: number (optional prefix filter; useful to narrow/confirm postal codes)
   *  - page?: number
   *  - limit?: number
   *
   * Returns paginated list of postal regions (postal codes).
   * Filters are echoed back in `filters`.
   */
  listPostalRegions = this.handler(async (req: Request, res: Response) => {
    // const { page, limit } = this.parsePagination(req);
    // const q = this.qInt(req, "q");
    // const query: MetadataQuery = {
    //   q,
    //   page,
    //   limit,
    // };

    const result = await this.metadataService.getPostalRegions();

    // if (isPaginatedResult(result)) {
    //   this.paginated(res, {
    //     items: result.items,
    //     total: result.total,
    //     page: result.page,
    //     limit: result.limit,
    //     filters: { q: q || undefined },
    //   });
    //   return;
    // }

    this.ok(res, result);
  });
}
