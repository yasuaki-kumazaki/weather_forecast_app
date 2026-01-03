import type { ForecastMetric, MeasurementMetric } from "../api/types";

function isRecord(x: unknown): x is Record<string, unknown> {
  return typeof x === "object" && x !== null;
}

export function isForecastMetric(x: unknown): x is ForecastMetric {
  if (!isRecord(x)) return false;
  return (
    typeof x.metricKey === "string" &&
    typeof x.unit === "string" &&
    Array.isArray(x.forecast)
  );
}

export function isForecastMetricArray(x: unknown): x is ForecastMetric[] {
  return Array.isArray(x) && x.every(isForecastMetric);
}

export function isMeasurementMetric(x: unknown): x is MeasurementMetric {
  if (!isRecord(x)) return false;
  if (typeof x.metricKey !== "string") return false;
  if (typeof x.latitude !== "number" || typeof x.longitude !== "number")
    return false;
  if (typeof x.unit !== "string") return false;

  const meas = x.measurement;
  if (!isRecord(meas)) return false;

  return typeof meas.timestamp === "string" && typeof meas.value === "number";
}

export function isMeasurementMetricArray(x: unknown): x is MeasurementMetric[] {
  return Array.isArray(x) && x.every(isMeasurementMetric);
}
