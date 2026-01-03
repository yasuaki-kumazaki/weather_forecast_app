import {
  AdminRegionRepository,
  PostalRegionRepository,
  WeatherParameterRepository,
} from "../repositories";
import { BaseService } from "./baseService";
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
  async getAdminRegions(): Promise<RegionMetaResponse[]> {
    try {
      const rows = await this.adminRegions.findAll();

      return rows.map(({ id, name }) => ({ id, name }));
    } catch (err) {
      throw this.internalError("Failed to load admin regions.", err);
    }
  }

  async getPostalRegions(): Promise<RegionMetaResponse[]> {
    try {
      const rows = await this.postalRegions.findAll();

      return rows.map(({ id, name }) => ({ id, name }));
    } catch (err) {
      throw this.internalError("Failed to load admin regions.", err);
    }
  }

  async getWeatherParameters(): Promise<WeatherParameterMetaResponse[]> {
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

  async getWeatherCodes(): Promise<ReadonlyArray<WeatherCodeMeta>> {
    return WEATHER_CODES;
  }
}
