import type { Request, Response } from "express";
import { MetadataService } from "../../services";
import { BaseController } from "../baseController";

export class MetadataController extends BaseController {
  constructor(private readonly metadataService: MetadataService) {
    super();
  }

  /**
   * GET /metadata/admin-regions
   * Returns list of admin regions.
   */
  listAdminRegions = this.handler(async (req: Request, res: Response) => {
    const result = await this.metadataService.getAdminRegions();
    this.ok(res, result);
  });

  /**
   * GET /metadata/postal-regions
   * Returns list of postal regions (postal codes).
   */
  listPostalRegions = this.handler(async (req: Request, res: Response) => {
    const result = await this.metadataService.getPostalRegions();
    this.ok(res, result);
  });

  /**
   * GET /metadata/weather-parameters
   * Returns list of weather parameters.
   */
  listWeatherParameters = this.handler(async (req: Request, res: Response) => {
    const result = await this.metadataService.getWeatherParameters();
    this.ok(res, result);
  });

  /**
   * GET /metadata/weather-codes
   * Returns list of weather codes.
   */
  listWeatherCodes = this.handler(async (req: Request, res: Response) => {
    const result = await this.metadataService.getWeatherCodes();
    this.ok(res, result);
  });
}
