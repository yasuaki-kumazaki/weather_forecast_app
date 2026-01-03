export type ApiOk<T> = { ok: true; data: T; meta?: Record<string, unknown> };

export type ApiErr = {
  ok: false;
  error: { code: string; message: string; details?: unknown };
};

export type WeatherParamMeta = {
  metricKey: string;
  unit?: string | null;
  description?: string | null;
};

export type ForecastPoint = { timestamp: string; value: number };

export type ForecastMetric = {
  metricKey: string;
  unit: string;
  description?: string;
  forecast: ForecastPoint[];
};

export type MeasurementPoint = { timestamp: string; value: number };

export type MeasurementMetric = {
  metricKey: string;
  latitude: number;
  longitude: number;
  unit: string;
  description?: string;
  measurement: MeasurementPoint;
};

export type WeatherCodeMeta = {
  code: number;
  label: string;
  category: string;
};
