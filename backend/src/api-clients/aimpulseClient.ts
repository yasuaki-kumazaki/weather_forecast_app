import { BaseClient } from "./baseClient";
import type {
  AdminForecastQuery,
  AimpulseCurrentMeasurementItem,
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

  fetchForecastByGps(q: GpsForecastQuery): Promise<AimpulseForecastResponse> {
    return this.get<AimpulseForecastResponse>("/measurements", {
      latitude: q.lat,
      longitude: q.lon,
      "param-tag": q.providerTags,
      start: q.start,
    });
  }

  fetchForecastByPostalRegion(
    q: PostalForecastQuery
  ): Promise<AimpulseForecastResponse> {
    return this.get<AimpulseForecastResponse>("/measurements", {
      "station-uuid": q.stationUuid,
      "param-tag": q.providerTags,
      start: q.start,
    });
  }

  fetchForecastByAdminRegion(
    q: AdminForecastQuery
  ): Promise<AimpulseForecastResponse> {
    return this.get<AimpulseForecastResponse>("/measurements", {
      "station-uuid": q.stationUuid,
      "param-tag": q.providerTags,
      start: q.start,
    });
  }

  // this returns all measurement parameters
  // to retrieve target measurements, filter them with the descriptions
  fetchCurrentMeasurementByGps(
    q: GpsForecastQuery
  ): Promise<AimpulseCurrentMeasurementItem[]> {
    return this.get<AimpulseCurrentMeasurementItem[]>("/parameters", {
      latitude: q.lat,
      longitude: q.lon,
      limit: q.limit ?? 114, // To fetch all measurement
    });
  }

  fetchCurrentMeasurementByPostalRegion(
    q: PostalForecastQuery
  ): Promise<AimpulseCurrentMeasurementItem[]> {
    return this.get<AimpulseCurrentMeasurementItem[]>("/parameters", {
      "station-uuid": q.stationUuid,
      limit: q.limit ?? 114,
    });
  }

  fetchCurrentMeasurementByAdminRegion(
    q: AdminForecastQuery
  ): Promise<AimpulseCurrentMeasurementItem[]> {
    return this.get<AimpulseCurrentMeasurementItem[]>("/parameters", {
      "station-uuid": q.stationUuid,
      limit: q.limit ?? 114,
    });
  }
}
