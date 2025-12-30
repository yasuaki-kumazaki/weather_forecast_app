import type { Request, Response } from "express";
import { BaseController } from "../BaseController";

import { isPaginatedResult } from "../helpers/pagination";
import { parseLocation, parseTimeRange } from "./helpers";
import type { AimpulseService, ForecastQuery, MeasurementQuery } from "./types";

export class ForecastController extends BaseController {
  constructor(private readonly aimpulseService: AimpulseService) {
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
    const metricKeys = this.qStringArray(req, "metricKeys") ?? [];

    const postalCode = this.qString(req, "postalCode");
    const adminRegion = this.qString(req, "adminRegion");
    const lat = this.qFloat(req, "lat");
    const lon = this.qFloat(req, "lon");

    const from = this.qString(req, "from");
    const to = this.qString(req, "to");
    const timeDuration = this.qString(req, "timeDuration");

    const loc = parseLocation({
      postalCode,
      adminRegion,
      lat,
      lon,
      received: req.query,
    });
    if (!loc.ok) {
      this.fail(res, loc.code, loc.message, 400, loc.details);
      return;
    }

    const tr = parseTimeRange({ from, to, timeDuration, received: req.query });
    if (!tr.ok) {
      this.fail(res, tr.code, tr.message, 400, tr.details);
      return;
    }

    const { page, limit } = this.parsePagination(req);

    const query: ForecastQuery = {
      metricKeys,
      page,
      limit,
      ...loc.location,
      ...tr.range,
    };

    const result = await this.aimpulseService.getForecast(query);

    if (isPaginatedResult(result)) {
      this.paginated(res, {
        items: result.items,
        total: result.total,
        page: result.page,
        limit: result.limit,
        filters: {
          metricKeys,
          ...loc.location,
          ...tr.range,
        },
      });
      return;
    }

    this.ok(res, result);
  });

  /**
   * GET /measurements
   * Query:
   *  - metricKeys (repeatable) OR metricKeys[]=...
   *  - postalCode | adminRegion | (lat+lon)
   */
  getMeasurements = this.handler(async (req: Request, res: Response) => {
    const metricKeys = this.qStringArray(req, "metricKeys") ?? []; // can be empty

    const postalCode = this.qString(req, "postalCode");
    const adminRegion = this.qString(req, "adminRegion");
    const lat = this.qFloat(req, "lat");
    const lon = this.qFloat(req, "lon");

    const loc = parseLocation({
      postalCode,
      adminRegion,
      lat,
      lon,
      received: req.query,
    });
    if (!loc.ok) {
      this.fail(res, loc.code, loc.message, 400, loc.details);
      return;
    }

    const { page, limit } = this.parsePagination(req);

    const query: MeasurementQuery = {
      metricKeys,
      page,
      limit,
      ...loc.location,
    };

    const result = await this.aimpulseService.getMeasurements(query);

    if (isPaginatedResult(result)) {
      this.paginated(res, {
        items: result.items,
        total: result.total,
        page: result.page,
        limit: result.limit,
        filters: {
          metricKeys,
          ...loc.location,
        },
      });
      return;
    }

    this.ok(res, result);
  });
}
