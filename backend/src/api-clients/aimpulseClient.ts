import { BaseClient } from "./baseClient";
import type {
  AimpulseCurrentMeasurementItem,
  AimpulseForecastResponse,
  ForecastQuery,
} from "./types";

export class AimpulseClient extends BaseClient {
  constructor(baseUrl: string, apiKey: string) {
    super(baseUrl, {
      Authorization: `Basic ${Buffer.from(apiKey).toString("base64")}`,
    });
  }

  fetchForecast(q: ForecastQuery): Promise<AimpulseForecastResponse> {
    return this.get<AimpulseForecastResponse>("/measurements", {
      latitude: q.lat,
      longitude: q.lon,
      "station-uuid": q.stationUuid,
      "param-tag": q.providerTags,
      start: q.start,
      end: q.end,
    });
  }

  // this returns all measurement parameters
  // to retrieve target measurements, filter them with the descriptions

  fetchCurrentMeasurement(
    q: ForecastQuery
  ): Promise<AimpulseCurrentMeasurementItem[]> {
    return this.get<AimpulseCurrentMeasurementItem[]>("/parameters", {
      latitude: q.lat,
      longitude: q.lon,
      "station-uuid": q.stationUuid,
      limit: q.limit ?? 114,
    });
  }
}
