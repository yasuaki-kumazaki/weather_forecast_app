import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * - metricKey: what external systems will use
 * - providerTag: Aimpulse/DWD param-tag (used in Aimpulse requests as `param-tag`)
 * - unit: as defined by Aimpulse
 * - description: copied from Aimpulse metadata
 * - category: matches the ParameterCategory enum in schema.prisma
 */
const parameters = [
  // --- Temperature ---
  {
    metricKey: "temperature_2m",
    providerTag: "dwdweather:ttt",
    unit: "Kelvin",
    description: "TTT: temperature 2m above surface",
    category: "TEMPERATURE",
  },
  {
    metricKey: "dewpoint_2m",
    providerTag: "dwdweather:td",
    unit: "Kelvin",
    description: "Td: dewpoint 2m above surface",
    category: "TEMPERATURE",
  },
  {
    metricKey: "temperature_min_12h",
    providerTag: "dwdweather:tn",
    unit: "Kelvin",
    description: "TN: minimum temperature - within the last 12 hours",
    category: "TEMPERATURE",
  },
  {
    metricKey: "temperature_max_12h",
    providerTag: "dwdweather:tx",
    unit: "Kelvin",
    description: "TX: maximum temperature - within the last 12 hours",
    category: "TEMPERATURE",
  },

  // --- Wind ---
  {
    metricKey: "wind_speed_10m",
    providerTag: "dwdweather:ff",
    unit: "m/s",
    description: "FF: wind speed",
    category: "WIND",
  },
  {
    metricKey: "wind_direction_10m",
    providerTag: "dwdweather:dd",
    unit: "°",
    description: "DD: wind direction",
    category: "WIND",
  },

  // --- Pressure ---
  {
    metricKey: "surface_pressure",
    providerTag: "dwdweather:pppp",
    unit: "Pa",
    description: "PPPP: surface pressure, reduced",
    category: "PRESSURE",
  },

  // --- Clouds ---
  {
    metricKey: "cloud_cover_total",
    providerTag: "dwdweather:n",
    unit: "%",
    description: "N: total cloud cover",
    category: "CLOUDS",
  },
  {
    metricKey: "cloud_cover_low",
    providerTag: "dwdweather:nl",
    unit: "%",
    description: "Nl: low cloud cover (lower than 2 km)",
    category: "CLOUDS",
  },

  // --- Visibility ---
  {
    metricKey: "visibility",
    providerTag: "dwdweather:vv",
    unit: "m",
    description: "VV: visibility",
    category: "VISIBILITY",
  },

  // --- Precipitation amount ---
  {
    metricKey: "precip_amount_1h",
    providerTag: "dwdweather:rr1c",
    unit: "kg/m2",
    description: "RR1c: total precipitation during the last hour",
    category: "PRECIPITATION",
  },
  {
    metricKey: "precip_amount_6h",
    providerTag: "dwdweather:rr6c",
    unit: "kg/m2",
    description:
      "RR6c: total precipitation during the last 6 hours consistent with significant weather",
    category: "PRECIPITATION",
  },
  {
    metricKey: "precip_amount_24h",
    providerTag: "dwdweather:rrdc",
    unit: "kg/m2",
    description:
      "RRdc: total precipitation during the last 24 hours consistent with significant weather",
    category: "PRECIPITATION",
  },

  // --- Precipitation probability ---
  {
    metricKey: "precip_prob_6h",
    providerTag: "dwdweather:r600",
    unit: "%",
    description:
      "R600: probability of precipitation > 0.0mm during the last 6 hours",
    category: "PRECIPITATION",
  },
  {
    metricKey: "precip_prob_24h",
    providerTag: "dwdweather:rd00",
    unit: "%",
    description:
      "Rd00: probability of precipitation > 0.0 mm during the last 24 hours",
    category: "PRECIPITATION",
  },

  // --- Radiation / sunshine ---
  {
    metricKey: "global_irradiance_1h",
    providerTag: "dwdweather:rad1h",
    unit: "kJ/m2",
    description: "Rad1h: global irradiance",
    category: "RADIATION",
  },

  // --- Weather code ---
  {
    metricKey: "weather_code",
    providerTag: "dwdweather:ww",
    unit: null,
    description: "ww: significant weather",
    category: "WEATHER_CODE",
  },
];

async function main() {
  console.log("Seeding WeatherParameter...");

  for (const p of parameters) {
    await prisma.weatherParameter.upsert({
      where: { metricKey: p.metricKey },
      update: {
        providerTag: p.providerTag,
        unit: p.unit,
        description: p.description,
        category: p.category,
        isActive: true,
      },
      create: {
        metricKey: p.metricKey,
        providerTag: p.providerTag,
        unit: p.unit,
        description: p.description,
        category: p.category,
      },
    });

    console.log(`✔ Seeded ${p.metricKey} (${p.providerTag})`);
  }

  console.log("WeatherParameter seeding done.");
}

main()
  .catch((e) => {
    console.error("Seeding WeatherParameter failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
