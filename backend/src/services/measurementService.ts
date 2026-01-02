import { AimpulseClient } from "../api-clients/aimpulseClient";
import { MeasurementQuery } from "../controllers/aimpulse/types";
import {
  AdminRegionRepository,
  PostalRegionRepository,
  WeatherParameterRepository,
} from "../repositories";
import { BaseService } from "./baseService";

export interface MeasurementService {
  getMeasurements(query: MeasurementQuery): Promise<unknown>;
}

export class MeasurementService
  extends BaseService
  implements MeasurementService
{
  constructor(
    private readonly adminRegions: AdminRegionRepository,
    private readonly postalRegions: PostalRegionRepository,
    private readonly weatherParameters: WeatherParameterRepository,
    private readonly aimpulseAdminClient: AimpulseClient,
    private readonly aimpulsePostalClient: AimpulseClient,
    private readonly aimpulseGpsClient: AimpulseClient
  ) {
    super();
  }

  async getMeasurements(query: MeasurementQuery) {
    try {
      if (query.adminRegion) {
        const stationUuid = (
          await this.adminRegions.findByName(query.adminRegion)
        )?.providerUuid;
        if (stationUuid === undefined) {
          throw this.internalError("Failed to get admin information.");
        }
        return this.aimpulseAdminClient.fetchCurrentMeasurementByAdminRegion({
          stationUuid,
        });
      } else if (query.postalCode) {
        const stationUuid = (
          await this.postalRegions.findByName(query.postalCode)
        )?.providerUuid;
        if (stationUuid === undefined) {
          throw this.internalError("Failed to get postal code information.");
        }
        return this.aimpulsePostalClient.fetchCurrentMeasurementByPostalRegion({
          stationUuid,
        });
      } else {
        if (query.lat === undefined || query.lon === undefined) {
          throw this.badRequest(
            "Latitude and/or longitude isn't provided properly.ß"
          );
        }
        return this.aimpulseGpsClient.fetchCurrentMeasurementByGps({
          lat: query.lat,
          lon: query.lon,
        });
      }
    } catch (err) {
      throw this.notFound("Failed to get current measurements.");
    }
  }
}
