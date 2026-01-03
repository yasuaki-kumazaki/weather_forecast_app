import { $Enums } from "@prisma/client";

export type TimeseriesItem = {
  timestamp: string;
  value: number;
};

export type MeasurementResponse = {
  metricKey: string;
  latitude: number;
  longitude: number;
  unit: string;
  description: string;
  measurement: TimeseriesItem;
};

export type ForecastResponse = {
  metricKey: string;
  unit: string;
  description: string;
  forecast: TimeseriesItem[];
};

export type WeatherParameterMetaResponse = {
  id: string;
  metricKey: string;
  unit: string | null;
  description: string;
  category: $Enums.ParameterCategory;
};

export type RegionMetaResponse = {
  id: string; // internal UUID exposed to external systems
  name: string; // admin region name OR postal code string
};
