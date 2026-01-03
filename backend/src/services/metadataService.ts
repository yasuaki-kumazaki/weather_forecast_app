import { env } from "../config/env";
import {
  AdminRegionRepository,
  PostalRegionRepository,
  WeatherParameterRepository,
} from "../repositories";
import { BaseService } from "./baseService";
import { TtlCache } from "./cache/ttlCache";
import { WEATHER_CODES, WeatherCodeMeta } from "./metadata/weatherCodes";
import { RegionMetaResponse, WeatherParameterMetaResponse } from "./types";

export interface MetadataService {
  getAdminRegions(): Promise<RegionMetaResponse[]>;
  getPostalRegions(): Promise<RegionMetaResponse[]>;
  getWeatherParameters(): Promise<WeatherParameterMetaResponse[]>;
  getWeatherCodes(): Promise<ReadonlyArray<WeatherCodeMeta>>;
}

export class MetadataService extends BaseService implements MetadataService {
  constructor(
    private readonly adminRegions: AdminRegionRepository,
    private readonly postalRegions: PostalRegionRepository,
    private readonly weatherParameters: WeatherParameterRepository
  ) {
    super();
  }

  private adminRegionsCache = new TtlCache<any[]>(
    env.metadataCacheTtlSeconds * 1000
  );

  private postalRegionsCache = new TtlCache<any[]>(
    env.metadataCacheTtlSeconds * 1000
  );

  private weatherParametersCache = new TtlCache<any[]>(
    env.metadataCacheTtlSeconds * 1000
  );

  async getAdminRegions(): Promise<any[]> {
    const cached = this.adminRegionsCache.get("adminRegions");
    if (cached) return cached;

    const data = await this.fetchAdminRegionsFromProvider();
    this.adminRegionsCache.set("adminRegions", data);
    return data;
  }

  async getPostalRegions(): Promise<any[]> {
    const cached = this.postalRegionsCache.get("postalRegions");
    if (cached) return cached;

    const data = await this.fetchPostalRegionsFromProvider();
    this.postalRegionsCache.set("postalRegions", data);
    return data;
  }

  async getWeatherParameters(): Promise<any[]> {
    const cached = this.weatherParametersCache.get("weatherParameters");
    if (cached) return cached;

    const data = await this.fetchWeatherParametersFromProvider();
    this.weatherParametersCache.set("weatherParameters", data);
    return data;
  }

  async getWeatherCodes(): Promise<ReadonlyArray<WeatherCodeMeta>> {
    return WEATHER_CODES;
  }

  async fetchAdminRegionsFromProvider(): Promise<RegionMetaResponse[]> {
    try {
      const rows = await this.adminRegions.findAll();

      return rows.map(({ id, name }) => ({ id, name }));
    } catch (err) {
      throw this.internalError("Failed to load admin regions.", err);
    }
  }

  async fetchPostalRegionsFromProvider(): Promise<RegionMetaResponse[]> {
    try {
      const rows = await this.postalRegions.findAll();

      return rows.map(({ id, name }) => ({ id, name }));
    } catch (err) {
      throw this.internalError("Failed to load admin regions.", err);
    }
  }

  async fetchWeatherParametersFromProvider(): Promise<
    WeatherParameterMetaResponse[]
  > {
    try {
      const rows = await this.weatherParameters.findAllMetricKeys();
      return rows.map(({ id, metricKey, unit, description, category }) => ({
        id,
        metricKey,
        unit,
        description,
        category,
      }));
    } catch (err) {
      throw this.internalError("Failed to load metric keys.", err);
    }
  }
}
