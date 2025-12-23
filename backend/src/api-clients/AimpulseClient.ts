import { BaseClient } from "./BaseClient";
import type {
  AdminForecastQuery,
  AimpulseForecastResponse,
  GpsForecastQuery,
  PostalForecastQuery,
} from "./types";

export class AimpulseClient extends BaseClient {
  constructor(baseUrl: string, apiKey: string) {
    super(baseUrl, {
      Authorization: `Basic ${Buffer.from(apiKey).toString("base64")}`,
    });
  }

  fetchByGps(q: GpsForecastQuery): Promise<AimpulseForecastResponse> {
    return this.get<AimpulseForecastResponse>("/measurements", {
      latitude: q.lat,
      longitude: q.lon,
      "param-tag": q.providerTags,
      start: q.start,
    });
  }

  fetchByPostalCode(q: PostalForecastQuery): Promise<AimpulseForecastResponse> {
    return this.get<AimpulseForecastResponse>("/measurements", {
      "station-uuid": q.stationUuid,
      "param-tag": q.providerTags,
      start: q.start,
    });
  }

  fetchByAdminRegion(q: AdminForecastQuery): Promise<AimpulseForecastResponse> {
    return this.get<AimpulseForecastResponse>("/measurements", {
      "station-uuid": q.stationUuid,
      "param-tag": q.providerTags,
      start: q.start,
    });
  }
}
