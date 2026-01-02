import { AimpulseClient } from "../api-clients/aimpulseClient";
import { AimpulseForecastResponse } from "../api-clients/types";
import { ForecastQuery } from "../controllers/aimpulse/types";
import {
  AdminRegionRepository,
  PostalRegionRepository,
  WeatherParameterRepository,
} from "../repositories";
import { BaseService } from "./baseService";

export interface ForecastService {
  getForecast(query: ForecastQuery): Promise<AimpulseForecastResponse[]>;
}

export class ForecastService extends BaseService implements ForecastService {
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

  async getForecast(query: ForecastQuery): Promise<AimpulseForecastResponse[]> {
    const paramTags = (
      await this.weatherParameters.findManyByMetricKeys(query.metricKeys)
    ).map((row) => row.providerTag);

    if (paramTags.length === 0) {
      throw this.badRequest("Metric key isn't provided.");
    }

    if (query.adminRegion) {
      const stationUuid = (
        await this.adminRegions.findByName(query.adminRegion)
      )?.providerUuid;

      if (!stationUuid) {
        throw this.notFound("Admin region not found.");
      }

      return Promise.all(
        paramTags.map((providerTag) =>
          this.aimpulseAdminClient.fetchForecast({
            stationUuid,
            providerTag,
          })
        )
      );
    }

    if (query.postalCode) {
      const stationUuid = (
        await this.postalRegions.findByName(query.postalCode)
      )?.providerUuid;

      if (!stationUuid) {
        throw this.notFound("Postal code not found.");
      }

      return Promise.all(
        paramTags.map((providerTag) =>
          this.aimpulsePostalClient.fetchForecast({
            stationUuid,
            providerTag,
          })
        )
      );
    }

    if (!query.lat || !query.lon) {
      throw this.badRequest(
        "Latitude and/or longitude isn't provided properly."
      );
    }

    return Promise.all(
      paramTags.map((providerTag) =>
        this.aimpulseGpsClient.fetchForecast({
          lat: query.lat,
          lon: query.lon,
          providerTag,
        })
      )
    );
  }
}
