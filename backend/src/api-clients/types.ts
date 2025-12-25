export type AimpulseTimeseriesItem = {
  timestamp: string;
  value: number;
};

export type AimpulseForecastResponse = Record<string, AimpulseTimeseriesItem[]>;

export type AimpulseCurrentMeasurementItem = {
  uuid: string;
  latitude: number;
  longitude: number;
  type: string;
  unit: string | null;
  reference: string | null;
  description: string;
  firstMeasurement: AimpulseTimeseriesItem;
  lastMeasurement: AimpulseTimeseriesItem;
  lastReceived: string;
};

export type GpsForecastQuery = {
  lat: number;
  lon: number;
  providerTags?: string[]; // for parameter tags, e.g. "dwdweather:ttt" for temperature 2m above surface
  start?: string; // for time duration, e.g. "P+1d" for the next 24h and "P+7d" for the next 7days
  limit?: number;
};

export type PostalForecastQuery = {
  stationUuid: string;
  providerTags?: string[];
  start?: string;
  limit?: number;
};

export type AdminForecastQuery = {
  stationUuid: string;
  providerTags?: string[];
  start?: string;
  limit?: number;
};
