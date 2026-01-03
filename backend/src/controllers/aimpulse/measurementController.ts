import type { Request, Response } from "express";
import { BaseController } from "../baseController";
import { parseLocation } from "./helpers";
import type { MeasurementQuery, MeasurementService } from "./types";

export class MeasurementController extends BaseController {
  constructor(private readonly measurementService: MeasurementService) {
    super();
  }
  /**
   * GET /measurements
   * Query:
   *  - metricKeys (repeatable) OR metricKeys[]=...
   *  - postalCode | adminRegion | (lat+lon)
   */
  getMeasurements = this.handler(async (req: Request, res: Response) => {
    const raw = {
      metricKeys: this.qStringArray(req, "metricKeys") ?? [], // can be empty

      postalCode: this.qString(req, "postalCode"),
      adminRegion: this.qString(req, "adminRegion"),
      lat: this.qFloat(req, "lat"),
      lon: this.qFloat(req, "lon"),
    };

    const loc = parseLocation({
      postalCode: raw.postalCode,
      adminRegion: raw.adminRegion,
      lat: raw.lat,
      lon: raw.lon,
      received: req.query,
    });
    if (!loc.ok) {
      this.fail(res, loc.code, loc.message, 400, loc.details);
      return;
    }

    const query: MeasurementQuery = {
      metricKeys: raw.metricKeys,
      ...loc.location,
    };

    const result = await this.measurementService.getMeasurements(query);
    this.okWithMeta(res, result, raw);
  });
}
