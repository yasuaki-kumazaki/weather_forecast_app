import { MeasurementQuery } from "../controllers/aimpulse/types";
import { BaseService } from "./baseService";

export interface MeasurementService {
  getMeasurements(query: MeasurementQuery): Promise<unknown>;
}

export class MeasurementService
  extends BaseService
  implements MeasurementService
{
  // constructor(
  //   private readonly adminRegions: AdminRegionRepository,
  //   private readonly postalRegions: PostalRegionRepository,
  //   private readonly weatherParameters: WeatherParameterRepository
  // ) {
  //   super();
  // }

  async getMeasurements(query: MeasurementQuery) {
    const location = query.adminRegion
      ? query.adminRegion
      : query.postalCode
      ? query.postalCode
      : { lan: query.lat, lon: query.lon };
    return {
      message: "mock metadata",
      items: [],
      total: 0,
      page: 1,
      limit: 20,
    };
  }
}
