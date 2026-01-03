export type WeatherCodeCategory =
  | "clear"
  | "clouds"
  | "fog"
  | "drizzle"
  | "rain"
  | "freezing_rain"
  | "snow"
  | "showers"
  | "thunderstorm";

export type WeatherCodeMeta = {
  code: number;
  label: string;
  category: WeatherCodeCategory;
};

export const WEATHER_CODES: ReadonlyArray<WeatherCodeMeta> = [
  { code: 0, label: "Clear sky", category: "clear" },
  { code: 1, label: "Mainly clear", category: "clear" },
  { code: 2, label: "Partly cloudy", category: "clouds" },
  { code: 3, label: "Overcast", category: "clouds" },

  { code: 45, label: "Fog", category: "fog" },
  { code: 48, label: "Depositing rime fog", category: "fog" },

  { code: 51, label: "Light drizzle", category: "drizzle" },
  { code: 53, label: "Moderate drizzle", category: "drizzle" },
  { code: 55, label: "Dense drizzle", category: "drizzle" },
  { code: 56, label: "Light freezing drizzle", category: "drizzle" },
  { code: 57, label: "Dense freezing drizzle", category: "drizzle" },

  { code: 61, label: "Slight rain", category: "rain" },
  { code: 63, label: "Moderate rain", category: "rain" },
  { code: 65, label: "Heavy rain", category: "rain" },
  { code: 66, label: "Light freezing rain", category: "freezing_rain" },
  { code: 67, label: "Heavy freezing rain", category: "freezing_rain" },

  { code: 71, label: "Slight snow", category: "snow" },
  { code: 73, label: "Moderate snow", category: "snow" },
  { code: 75, label: "Heavy snow", category: "snow" },
  { code: 77, label: "Snow grains", category: "snow" },

  { code: 80, label: "Slight rain showers", category: "showers" },
  { code: 81, label: "Moderate rain showers", category: "showers" },
  { code: 82, label: "Violent rain showers", category: "showers" },
  { code: 85, label: "Slight snow showers", category: "showers" },
  { code: 86, label: "Heavy snow showers", category: "showers" },

  { code: 95, label: "Thunderstorm", category: "thunderstorm" },
  {
    code: 96,
    label: "Thunderstorm with slight hail",
    category: "thunderstorm",
  },
  { code: 99, label: "Thunderstorm with heavy hail", category: "thunderstorm" },
] as const;

export const WEATHER_CODE_BY_CODE: ReadonlyMap<number, WeatherCodeMeta> =
  new Map(WEATHER_CODES.map((x) => [x.code, x]));

/**
 * Convenience formatter for APIs/UI. You can expose this in meta later if needed.
 */
export function formatWeatherCode(code: number): string {
  const meta = WEATHER_CODE_BY_CODE.get(code);
  return meta ? meta.label : `Unknown (${Math.trunc(code)})`;
}
