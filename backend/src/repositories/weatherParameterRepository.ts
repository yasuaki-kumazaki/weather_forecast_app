import { PrismaClient, RegionLevel, WeatherParameter } from "@prisma/client";

export interface WeatherParameterRepository {
  findByMetricKey(
    metricKey: string,
    regionLevel: RegionLevel
  ): Promise<WeatherParameter | null>;
  findByProviderTag(providerTag: string): Promise<WeatherParameter | null>;
  findManyByMetricKeys(metricKeys: string[]): Promise<WeatherParameter[]>;
  findAllMetricKeys(): Promise<WeatherParameter[]>;
  findAll(): Promise<WeatherParameter[]>;
}

export class PrismaWeatherParameterRepository
  implements WeatherParameterRepository
{
  private prisma: PrismaClient;

  constructor(prismaClient: PrismaClient) {
    this.prisma = prismaClient;
  }

  // get weather parameter metadata by metricKey for external systems
  async findByMetricKey(
    metricKey: string,
    regionLevel: RegionLevel
  ): Promise<WeatherParameter | null> {
    return this.prisma.weatherParameter.findUnique({
      where: {
        metricKey_regionLevel: {
          metricKey,
          regionLevel,
        },
      },
    });
  }

  // get weather parameter metadata by providerTag for API client layer or service layer
  async findByProviderTag(
    providerTag: string
  ): Promise<WeatherParameter | null> {
    return this.prisma.weatherParameter.findUnique({
      where: { providerTag },
    });
  }

  async findManyByMetricKeys(
    metricKeys: string[]
  ): Promise<WeatherParameter[]> {
    if (!metricKeys.length) return [];
    return this.prisma.weatherParameter.findMany({
      where: { metricKey: { in: metricKeys }, regionLevel: "GPS" },
    });
  }

  async findAllMetricKeys(): Promise<WeatherParameter[]> {
    return this.prisma.weatherParameter.findMany({
      where: { regionLevel: "GPS" },
      orderBy: { metricKey: "asc" },
    });
  }

  async findAll(): Promise<WeatherParameter[]> {
    return this.prisma.weatherParameter.findMany({
      orderBy: [{ metricKey: "asc" }, { regionLevel: "asc" }],
    });
  }
}
