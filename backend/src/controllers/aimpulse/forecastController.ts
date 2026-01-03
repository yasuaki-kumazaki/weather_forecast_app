import type { Request, Response } from "express";
import { BaseController } from "../baseController";
import { parseLocation, parseTimeRange } from "./helpers";
import type { ForecastQuery, ForecastService } from "./types";

export class ForecastController extends BaseController {
  constructor(private readonly forecastService: ForecastService) {
    super();
  }

  /**
   * GET /forecast
   * Query:
   *  - metricKeys=... (repeatable) OR metricKeys[]=...
   *  - postalCode | adminRegion | (lat+lon)
   *  - (from+to) | timeDuration
   */
  getForecast = this.handler(async (req: Request, res: Response) => {
    const raw = {
      metricKeys: this.qStringArray(req, "metricKeys") ?? [],

      postalCode: this.qString(req, "postalCode"),
      adminRegion: this.qString(req, "adminRegion"),
      lat: this.qFloat(req, "lat"),
      lon: this.qFloat(req, "lon"),

      from: this.qString(req, "from"),
      to: this.qString(req, "to"),
      timeDuration: this.qString(req, "timeDuration"),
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

    const tr = parseTimeRange({
      from: raw.from,
      to: raw.to,
      timeDuration: raw.timeDuration,
      received: req.query,
    });
    if (!tr.ok) {
      this.fail(res, tr.code, tr.message, 400, tr.details);
      return;
    }

    const query: ForecastQuery = {
      metricKeys: raw.metricKeys,
      ...loc.location,
      ...tr.range,
    };

    const result = await this.forecastService.getForecast(query);
    this.okWithMeta(res, result, raw);
  });
}
