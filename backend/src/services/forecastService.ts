import { AimpulseClient } from "../api-clients/aimpulseClient";
import { AimpulseTimeseriesItem } from "../api-clients/types";
import { ForecastQuery } from "../controllers/aimpulse/types";
import {
  AdminRegionRepository,
  PostalRegionRepository,
  WeatherParameterRepository,
} from "../repositories";
import { BaseService } from "./baseService";
import { ForecastResponse } from "./types";

export interface ForecastService {
  getForecast(query: ForecastQuery): Promise<ForecastResponse[]>;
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

  async getForecast(query: ForecastQuery): Promise<ForecastResponse[]> {
    const regionLevel = query.adminRegion
      ? "ADMIN"
      : query.postalCode
      ? "POSTAL"
      : "GPS";
    const params = query.metricKeys?.length
      ? (
          await this.weatherParameters.findManyByMetricKeys(
            query.metricKeys,
            regionLevel
          )
        ).map((p) => ({
          metricKey: p.metricKey,
          providerTag: p.providerTag,
          unit: p.unit,
          description: p.description,
        }))
      : (await this.weatherParameters.findAllMetricKeys(regionLevel)).map(
          (p) => ({
            metricKey: p.metricKey,
            providerTag: p.providerTag,
            unit: p.unit,
            description: p.description,
          })
        );
    if (!params.length) {
      return [];
    }

    const start = query.from ?? query.timeDuration;
    const end = query.to;

    const locationArgs: { stationUuid: string } | { lat: number; lon: number } =
      await (async () => {
        if (query.adminRegion) {
          const stationUuid = (
            await this.adminRegions.findByName(query.adminRegion)
          )?.providerUuid;

          if (!stationUuid) throw this.notFound("Admin region not found.");
          return { stationUuid };
        }

        if (query.postalCode) {
          const stationUuid = (
            await this.postalRegions.findByName(query.postalCode)
          )?.providerUuid;

          if (!stationUuid) throw this.notFound("Postal code not found.");
          return { stationUuid };
        }

        const { lat, lon } = query;
        if (lat === undefined || lon === undefined) {
          throw this.badRequest(
            "Latitude and/or longitude isn't provided properly."
          );
        }
        return { lat, lon };
      })();

    const client =
      "stationUuid" in locationArgs
        ? query.adminRegion
          ? this.aimpulseAdminClient
          : this.aimpulsePostalClient
        : this.aimpulseGpsClient;

    const responses = await Promise.all(
      params.map(async (p): Promise<ForecastResponse | undefined> => {
        const apiRes = await client.fetchForecast({
          ...locationArgs,
          providerTag: p.providerTag,
          start,
          end,
        });
        const values: AimpulseTimeseriesItem[] =
          Object.values(apiRes ?? {})[0] ?? [];
        if (!values.length) return undefined;

        return {
          metricKey: p.metricKey,
          unit: p.unit ?? "",
          description: p.description,
          forecast: values,
        };
      })
    );
    return responses.filter((x): x is ForecastResponse => x !== undefined);
  }
}
