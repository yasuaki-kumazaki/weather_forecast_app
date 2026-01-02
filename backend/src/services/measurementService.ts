import { AimpulseClient } from "../api-clients/aimpulseClient";
import { MeasurementQuery } from "../controllers/aimpulse/types";
import { AdminRegionRepository, PostalRegionRepository } from "../repositories";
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
    private readonly aimpulseAdminClient: AimpulseClient,
    private readonly aimpulsePostalClient: AimpulseClient,
    private readonly aimpulseGpsClient: AimpulseClient
  ) {
    super();
  }

  async getMeasurements(query: MeasurementQuery): Promise<unknown> {
    if (query.adminRegion) {
      const stationUuid = (
        await this.adminRegions.findByName(query.adminRegion)
      )?.providerUuid;

      if (stationUuid === undefined) {
        throw this.notFound("Admin region not found.");
      }

      return this.aimpulseAdminClient.fetchCurrentMeasurement({
        stationUuid,
      });
    }

    if (query.postalCode) {
      const stationUuid = (
        await this.postalRegions.findByName(query.postalCode)
      )?.providerUuid;

      if (stationUuid === undefined) {
        throw this.notFound("Postal code not found.");
      }

      return this.aimpulsePostalClient.fetchCurrentMeasurement({
        stationUuid,
      });
    }

    if (query.lat === undefined || query.lon === undefined) {
      throw this.badRequest(
        "Latitude and/or longitude isn't provided properly."
      );
    }

    return this.aimpulseGpsClient.fetchCurrentMeasurement({
      lat: query.lat,
      lon: query.lon,
    });
  }
}
