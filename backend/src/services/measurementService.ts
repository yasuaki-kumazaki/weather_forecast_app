import { AimpulseClient } from "../api-clients/aimpulseClient";
import { AimpulseCurrentMeasurementItem } from "../api-clients/types";
import { MeasurementQuery } from "../controllers/aimpulse/types";
import {
  AdminRegionRepository,
  PostalRegionRepository,
  WeatherParameterRepository,
} from "../repositories";
import { BaseService } from "./baseService";
import { MeasurementResponse } from "./types";

export interface MeasurementService {
  getMeasurements(query: MeasurementQuery): Promise<MeasurementResponse[]>;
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

  async getMeasurements(
    query: MeasurementQuery
  ): Promise<MeasurementResponse[]> {
    let rows: AimpulseCurrentMeasurementItem[];

    // fetch data via Aimpulse API
    if (query.adminRegion) {
      const stationUuid = (
        await this.adminRegions.findByName(query.adminRegion)
      )?.providerUuid;
      if (!stationUuid) throw this.notFound("Admin region not found.");

      rows = await this.aimpulseAdminClient.fetchCurrentMeasurement({
        stationUuid,
      });
    } else if (query.postalCode) {
      const stationUuid = (
        await this.postalRegions.findByName(query.postalCode)
      )?.providerUuid;
      if (!stationUuid) throw this.notFound("Postal code not found.");

      rows = await this.aimpulsePostalClient.fetchCurrentMeasurement({
        stationUuid,
      });
    } else {
      const { lat, lon } = query;
      if (lat === undefined || lon === undefined) {
        throw this.badRequest(
          "Latitude and/or longitude isn't provided properly."
        );
      }

      rows = await this.aimpulseGpsClient.fetchCurrentMeasurement({ lat, lon });
    }

    // fetch all weather parameter descriptions to map metric keys into the result
    const params = (await this.weatherParameters.findAllMetricKeys()).map(
      (p) => ({
        metricKey: p.metricKey,
        desc: p.description,
      })
    );

    const result: MeasurementResponse[] = [];

    // map the result by the description
    for (const row of rows) {
      const match = params.find((p) => row.description.includes(p.desc));
      if (!match) continue;

      result.push({
        metricKey: match.metricKey,
        latitude: row.latitude,
        longitude: row.longitude,
        unit: row.unit ?? "",
        description: row.description,
        measurement: row.firstMeasurement,
      });
    }

    return result;
  }
}
