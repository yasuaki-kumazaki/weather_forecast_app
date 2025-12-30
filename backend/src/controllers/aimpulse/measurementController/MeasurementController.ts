import type { Request, Response } from "express";
import { BaseController } from "../../BaseController";

// import { isPaginatedResult } from "../../helpers/pagination";
import { parseLocation } from "../helpers";
import type { MeasurementQuery, MeasurementService } from "../types";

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

    // const { page, limit } = this.parsePagination(req);

    const query: MeasurementQuery = {
      metricKeys,
      // page,
      // limit,
      ...loc.location,
    };

    const result = await this.measurementService.getMeasurements(query);

    // if (isPaginatedResult(result)) {
    //   this.paginated(res, {
    //     items: result.items,
    //     total: result.total,
    //     page: result.page,
    //     limit: result.limit,
    //     filters: {
    //       metricKeys,
    //       ...loc.location,
    //     },
    //   });
    //   return;
    // }

    this.ok(res, result);
  });
}
