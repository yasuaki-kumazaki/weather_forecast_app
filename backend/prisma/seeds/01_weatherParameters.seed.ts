import type {
  ParameterCategory,
  PrismaClient,
  RegionLevel,
  WeatherParameter,
} from "@prisma/client";
import weatherParameters from "../data/weatherParameters";

export async function seedWeatherParameters(
  prisma: PrismaClient
): Promise<void> {
  console.log("Seeding weather parameters...");

  for (const item of weatherParameters) {
    await prisma.weatherParameter.upsert({
      where: {
        metricKey_regionLevel: {
          metricKey: item.metricKey,
          regionLevel: item.regionLevel as RegionLevel,
        },
      },
      update: {
        providerTag: item.providerTag,
        unit: item.unit,
        description: item.description,
        category: item.category as ParameterCategory,
      },
      create: item as WeatherParameter,
    });
  }

  console.log(
    `✅ Successfully upserted ${weatherParameters.length} weather parameters.`
  );
}
