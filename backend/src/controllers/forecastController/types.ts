export type LocationInput =
  | { postalCode: string; adminRegion?: never; lat?: never; lon?: never }
  | { adminRegion: string; postalCode?: never; lat?: never; lon?: never }
  | { lat: number; lon: number; adminRegion?: never; postalCode?: never };

export type TimeRange =
  | {
      from: string; // ISO date/time
      to: string; // ISO date/time
      timeDuration?: never;
    }
  | {
      timeDuration: string; // e.g. P+1d for the next 24h
      from?: never;
      to?: never;
    };

export type BaseForecastQuery = {
  metricKeys: string[];
  page?: number;
  limit?: number;
};

export type ForecastQuery = BaseForecastQuery & LocationInput & TimeRange;
export type MeasurementQuery = BaseForecastQuery & LocationInput;

export interface AimpulseService {
  getForecast(query: ForecastQuery): Promise<unknown>;
  getMeasurements(query: MeasurementQuery): Promise<unknown>;
}

export type PaginatedResult<T = unknown> = {
  items: T[];
  total: number;
  page: number;
  limit: number;
};
