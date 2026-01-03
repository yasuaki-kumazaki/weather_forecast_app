import type { WeatherCodeMeta } from "../api/types";

export type WeatherCodeLookup = ReadonlyMap<number, string>;

export function buildWeatherCodeLookup(
  codes: readonly WeatherCodeMeta[]
): WeatherCodeLookup {
  return new Map(codes.map((c) => [c.code, c.label]));
}

export function isWeatherCodeMetric(metricKey: string): boolean {
  return metricKey === "weather_code";
}

export function formatWeatherCode(
  value: number,
  lookup?: WeatherCodeLookup
): string {
  const code = Math.trunc(value);
  const label = lookup?.get(code);
  return label ? `${label} (${code})` : `Unknown (${code})`;
}
