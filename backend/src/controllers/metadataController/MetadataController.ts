import type { Request, Response } from "express";
import { MetadataService } from "../../services/MetadataService";
import { BaseController } from "../BaseController";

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
    const result = await this.metadataService.getWeatherParameters();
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
    const result = await this.metadataService.getAdminRegions();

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
    const result = await this.metadataService.getPostalRegions();

    this.ok(res, result);
  });
}
