import type { Request, Response } from "express";
import { MetadataService } from "../../services";
import { BaseController } from "../BaseController";
import { RegionMetaResult, WeatherParameterMetaResult } from "./types";

export class MetadataController extends BaseController {
  constructor(private readonly metadataService: MetadataService) {
    super();
  }

  /**
   * GET /metadata/admin-regions
   * Returns list of admin regions.
   */
  listAdminRegions = this.handler(async (req: Request, res: Response) => {
    const rows = await this.metadataService.getAdminRegions();
    const result: RegionMetaResult[] = rows.map((p) => ({
      id: p.id,
      name: p.name,
    }));

    this.ok(res, result);
  });

  /**
   * GET /metadata/postal-regions
   * Returns list of postal regions (postal codes).
   */
  listPostalRegions = this.handler(async (req: Request, res: Response) => {
    const rows = await this.metadataService.getPostalRegions();
    const result: RegionMetaResult[] = rows.map((p) => ({
      id: p.id,
      name: p.name,
    }));

    this.ok(res, result);
  });

  /**
   * GET /metadata/weather-parameters
   * Returns list of weather parameters.
   */
  listWeatherParameters = this.handler(async (req: Request, res: Response) => {
    const rows = await this.metadataService.getWeatherParameters();
    const result: WeatherParameterMetaResult[] = rows.map((p) => ({
      id: p.id,
      metricKey: p.metricKey,
      unit: p.unit,
      description: p.description,
      category: p.category,
    }));

    this.ok(res, result);
  });
}
