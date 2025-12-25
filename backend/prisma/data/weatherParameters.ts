/**
 * - metricKey: what external systems will use
 * - providerTag: Aimpulse/DWD param-tag (used in Aimpulse requests as `param-tag`)
 * - unit: as defined by Aimpulse
 * - description: copied from Aimpulse metadata
 * - category: matches the ParameterCategory enum in schema.prisma
 */
const weatherParameters = [
  // --- Temperature ---
  {
    metricKey: "temperature_2m",
    providerTag: "dwdweather:ttt",
    unit: "Kelvin",
    description: "TTT: temperature 2m above surface",
    category: "TEMPERATURE",
    regionLevel: "GPS",
  },
  {
    metricKey: "dewpoint_2m",
    providerTag: "dwdweather:td",
    unit: "Kelvin",
    description: "Td: dewpoint 2m above surface",
    category: "TEMPERATURE",
    regionLevel: "GPS",
  },
  {
    metricKey: "temperature_min_12h",
    providerTag: "dwdweather:tn",
    unit: "Kelvin",
    description: "TN: minimum temperature - within the last 12 hours",
    category: "TEMPERATURE",
    regionLevel: "GPS",
  },
  {
    metricKey: "temperature_max_12h",
    providerTag: "dwdweather:tx",
    unit: "Kelvin",
    description: "TX: maximum temperature - within the last 12 hours",
    category: "TEMPERATURE",
    regionLevel: "GPS",
  },

  // --- Wind ---
  {
    metricKey: "wind_speed_10m",
    providerTag: "dwdweather:ff",
    unit: "m/s",
    description: "FF: wind speed",
    category: "WIND",
    regionLevel: "GPS",
  },
  {
    metricKey: "wind_direction_10m",
    providerTag: "dwdweather:dd",
    unit: "°",
    description: "DD: wind direction",
    category: "WIND",
    regionLevel: "GPS",
  },

  // --- Pressure ---
  {
    metricKey: "surface_pressure",
    providerTag: "dwdweather:pppp",
    unit: "Pa",
    description: "PPPP: surface pressure, reduced",
    category: "PRESSURE",
    regionLevel: "GPS",
  },

  // --- Clouds ---
  {
    metricKey: "cloud_cover_total",
    providerTag: "dwdweather:n",
    unit: "%",
    description: "N: total cloud cover",
    category: "CLOUDS",
    regionLevel: "GPS",
  },
  {
    metricKey: "cloud_cover_low",
    providerTag: "dwdweather:nl",
    unit: "%",
    description: "Nl: low cloud cover (lower than 2 km)",
    category: "CLOUDS",
    regionLevel: "GPS",
  },

  // --- Visibility ---
  {
    metricKey: "visibility",
    providerTag: "dwdweather:vv",
    unit: "m",
    description: "VV: visibility",
    category: "VISIBILITY",
    regionLevel: "GPS",
  },

  // --- Precipitation amount ---
  {
    metricKey: "precip_amount_1h",
    providerTag: "dwdweather:rr1c",
    unit: "kg/m2",
    description: "RR1c: total precipitation during the last hour",
    category: "PRECIPITATION",
    regionLevel: "GPS",
  },
  {
    metricKey: "precip_amount_6h",
    providerTag: "dwdweather:rr6c",
    unit: "kg/m2",
    description:
      "RR6c: total precipitation during the last 6 hours consistent with significant weather",
    category: "PRECIPITATION",
    regionLevel: "GPS",
  },
  {
    metricKey: "precip_amount_24h",
    providerTag: "dwdweather:rrdc",
    unit: "kg/m2",
    description:
      "RRdc: total precipitation during the last 24 hours consistent with significant weather",
    category: "PRECIPITATION",
    regionLevel: "GPS",
  },

  // --- Precipitation probability ---
  {
    metricKey: "precip_prob_6h",
    providerTag: "dwdweather:r600",
    unit: "%",
    description:
      "R600: probability of precipitation > 0.0mm during the last 6 hours",
    category: "PRECIPITATION",
    regionLevel: "GPS",
  },
  {
    metricKey: "precip_prob_24h",
    providerTag: "dwdweather:rd00",
    unit: "%",
    description:
      "Rd00: probability of precipitation > 0.0 mm during the last 24 hours",
    category: "PRECIPITATION",
    regionLevel: "GPS",
  },

  // --- Radiation / sunshine ---
  {
    metricKey: "global_irradiance_1h",
    providerTag: "dwdweather:rad1h",
    unit: "kJ/m2",
    description: "Rad1h: global irradiance",
    category: "RADIATION",
    regionLevel: "GPS",
  },

  // --- Weather code ---
  {
    metricKey: "weather_code",
    providerTag: "dwdweather:ww",
    unit: null,
    description: "ww: significant weather",
    category: "WEATHER_CODE",
    regionLevel: "GPS",
  },
  // For Admin Region
  {
    metricKey: "temperature_2m",
    providerTag: "dwdweatheradmin:ttt",
    unit: "Kelvin",
    description: "TTT: temperature 2m above surface",
    category: "TEMPERATURE",
    regionLevel: "ADMIN",
  },
  {
    metricKey: "dewpoint_2m",
    providerTag: "dwdweatheradmin:td",
    unit: "Kelvin",
    description: "Td: dewpoint 2m above surface",
    category: "TEMPERATURE",
    regionLevel: "ADMIN",
  },
  {
    metricKey: "temperature_min_12h",
    providerTag: "dwdweatheradmin:tn",
    unit: "Kelvin",
    description: "TN: minimum temperature - within the last 12 hours",
    category: "TEMPERATURE",
    regionLevel: "ADMIN",
  },
  {
    metricKey: "temperature_max_12h",
    providerTag: "dwdweatheradmin:tx",
    unit: "Kelvin",
    description: "TX: maximum temperature - within the last 12 hours",
    category: "TEMPERATURE",
    regionLevel: "ADMIN",
  },
  {
    metricKey: "wind_speed_10m",
    providerTag: "dwdweatheradmin:ff",
    unit: "m/s",
    description: "FF: wind speed",
    category: "WIND",
    regionLevel: "ADMIN",
  },
  {
    metricKey: "wind_direction_10m",
    providerTag: "dwdweatheradmin:dd",
    unit: "°",
    description: "DD: wind direction",
    category: "WIND",
    regionLevel: "ADMIN",
  },
  {
    metricKey: "surface_pressure",
    providerTag: "dwdweatheradmin:pppp",
    unit: "Pa",
    description: "PPPP: surface pressure, reduced",
    category: "PRESSURE",
    regionLevel: "ADMIN",
  },
  {
    metricKey: "cloud_cover_total",
    providerTag: "dwdweatheradmin:n",
    unit: "%",
    description: "N: total cloud cover",
    category: "CLOUDS",
    regionLevel: "ADMIN",
  },
  {
    metricKey: "cloud_cover_low",
    providerTag: "dwdweatheradmin:nl",
    unit: "%",
    description: "Nl: low cloud cover (lower than 2 km)",
    category: "CLOUDS",
    regionLevel: "ADMIN",
  },
  {
    metricKey: "visibility",
    providerTag: "dwdweatheradmin:vv",
    unit: "m",
    description: "VV: visibility",
    category: "VISIBILITY",
    regionLevel: "ADMIN",
  },
  {
    metricKey: "precip_amount_1h",
    providerTag: "dwdweatheradmin:rr1c",
    unit: "kg/m2",
    description: "RR1c: total precipitation during the last hour",
    category: "PRECIPITATION",
    regionLevel: "ADMIN",
  },
  {
    metricKey: "precip_amount_6h",
    providerTag: "dwdweatheradmin:rr6c",
    unit: "kg/m2",
    description:
      "RR6c: total precipitation during the last 6 hours consistent with significant weather",
    category: "PRECIPITATION",
    regionLevel: "ADMIN",
  },
  {
    metricKey: "precip_amount_24h",
    providerTag: "dwdweatheradmin:rrdc",
    unit: "kg/m2",
    description:
      "RRdc: total precipitation during the last 24 hours consistent with significant weather",
    category: "PRECIPITATION",
    regionLevel: "ADMIN",
  },
  {
    metricKey: "precip_prob_6h",
    providerTag: "dwdweatheradmin:r600",
    unit: "%",
    description:
      "R600: probability of precipitation > 0.0mm during the last 6 hours",
    category: "PRECIPITATION",
    regionLevel: "ADMIN",
  },
  {
    metricKey: "precip_prob_24h",
    providerTag: "dwdweatheradmin:rd00",
    unit: "%",
    description:
      "Rd00: probability of precipitation > 0.0 mm during the last 24 hours",
    category: "PRECIPITATION",
    regionLevel: "ADMIN",
  },
  {
    metricKey: "global_irradiance_1h",
    providerTag: "dwdweatheradmin:rad1h",
    unit: "kJ/m2",
    description: "Rad1h: global irradiance",
    category: "RADIATION",
    regionLevel: "ADMIN",
  },
  {
    metricKey: "weather_code",
    providerTag: "dwdweatheradmin:ww",
    unit: null,
    description: "ww: significant weather",
    category: "WEATHER_CODE",
    regionLevel: "ADMIN",
  },

  // For Postal Region
  {
    metricKey: "temperature_2m",
    providerTag: "dwdweatherpostal:ttt",
    unit: "Kelvin",
    description: "TTT: temperature 2m above surface",
    category: "TEMPERATURE",
    regionLevel: "POSTAL",
  },
  {
    metricKey: "dewpoint_2m",
    providerTag: "dwdweatherpostal:td",
    unit: "Kelvin",
    description: "Td: dewpoint 2m above surface",
    category: "TEMPERATURE",
    regionLevel: "POSTAL",
  },
  {
    metricKey: "temperature_min_12h",
    providerTag: "dwdweatherpostal:tn",
    unit: "Kelvin",
    description: "TN: minimum temperature - within the last 12 hours",
    category: "TEMPERATURE",
    regionLevel: "POSTAL",
  },
  {
    metricKey: "temperature_max_12h",
    providerTag: "dwdweatherpostal:tx",
    unit: "Kelvin",
    description: "TX: maximum temperature - within the last 12 hours",
    category: "TEMPERATURE",
    regionLevel: "POSTAL",
  },
  {
    metricKey: "wind_speed_10m",
    providerTag: "dwdweatherpostal:ff",
    unit: "m/s",
    description: "FF: wind speed",
    category: "WIND",
    regionLevel: "POSTAL",
  },
  {
    metricKey: "wind_direction_10m",
    providerTag: "dwdweatherpostal:dd",
    unit: "°",
    description: "DD: wind direction",
    category: "WIND",
    regionLevel: "POSTAL",
  },
  {
    metricKey: "surface_pressure",
    providerTag: "dwdweatherpostal:pppp",
    unit: "Pa",
    description: "PPPP: surface pressure, reduced",
    category: "PRESSURE",
    regionLevel: "POSTAL",
  },
  {
    metricKey: "cloud_cover_total",
    providerTag: "dwdweatherpostal:n",
    unit: "%",
    description: "N: total cloud cover",
    category: "CLOUDS",
    regionLevel: "POSTAL",
  },
  {
    metricKey: "cloud_cover_low",
    providerTag: "dwdweatherpostal:nl",
    unit: "%",
    description: "Nl: low cloud cover (lower than 2 km)",
    category: "CLOUDS",
    regionLevel: "POSTAL",
  },
  {
    metricKey: "visibility",
    providerTag: "dwdweatherpostal:vv",
    unit: "m",
    description: "VV: visibility",
    category: "VISIBILITY",
    regionLevel: "POSTAL",
  },
  {
    metricKey: "precip_amount_1h",
    providerTag: "dwdweatherpostal:rr1c",
    unit: "kg/m2",
    description: "RR1c: total precipitation during the last hour",
    category: "PRECIPITATION",
    regionLevel: "POSTAL",
  },
  {
    metricKey: "precip_amount_6h",
    providerTag: "dwdweatherpostal:rr6c",
    unit: "kg/m2",
    description:
      "RR6c: total precipitation during the last 6 hours consistent with significant weather",
    category: "PRECIPITATION",
    regionLevel: "POSTAL",
  },
  {
    metricKey: "precip_amount_24h",
    providerTag: "dwdweatherpostal:rrdc",
    unit: "kg/m2",
    description:
      "RRdc: total precipitation during the last 24 hours consistent with significant weather",
    category: "PRECIPITATION",
    regionLevel: "POSTAL",
  },
  {
    metricKey: "precip_prob_6h",
    providerTag: "dwdweatherpostal:r600",
    unit: "%",
    description:
      "R600: probability of precipitation > 0.0mm during the last 6 hours",
    category: "PRECIPITATION",
    regionLevel: "POSTAL",
  },
  {
    metricKey: "precip_prob_24h",
    providerTag: "dwdweatherpostal:rd00",
    unit: "%",
    description:
      "Rd00: probability of precipitation > 0.0 mm during the last 24 hours",
    category: "PRECIPITATION",
    regionLevel: "POSTAL",
  },
  {
    metricKey: "global_irradiance_1h",
    providerTag: "dwdweatherpostal:rad1h",
    unit: "kJ/m2",
    description: "Rad1h: global irradiance",
    category: "RADIATION",
    regionLevel: "POSTAL",
  },
  {
    metricKey: "weather_code",
    providerTag: "dwdweatherpostal:ww",
    unit: null,
    description: "ww: significant weather",
    category: "WEATHER_CODE",
    regionLevel: "POSTAL",
  },
];

export default weatherParameters;
