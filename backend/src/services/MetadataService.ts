import {
  RegionMetaResult,
  WeatherParameterMetaResult,
} from "../controllers/metadataController/types";
import {
  AdminRegionRepository,
  PostalRegionRepository,
  WeatherParameterRepository,
} from "../repositories";
import { BaseService } from "./BaseService";

export interface MetadataService {
  getAdminRegions(): Promise<RegionMetaResult[]>;
  getPostalRegions(): Promise<RegionMetaResult[]>;
  getWeatherParameters(): Promise<WeatherParameterMetaResult[]>;
}

export class MetadataService extends BaseService implements MetadataService {
  constructor(
    private readonly adminRegions: AdminRegionRepository,
    private readonly postalRegions: PostalRegionRepository,
    private readonly weatherParameters: WeatherParameterRepository
  ) {
    super();
  }
  async getAdminRegions(): Promise<RegionMetaResult[]> {
    try {
      const rows = await this.adminRegions.findAll();

      return rows.map((p) => ({
        id: p.id,
        name: p.name,
      }));
    } catch (err) {
      throw this.internalError("Failed to load admin regions.", err);
    }
  }

  async getPostalRegions(): Promise<RegionMetaResult[]> {
    try {
      const rows = await this.postalRegions.findAll();

      return rows.map((p) => ({
        id: p.id,
        name: p.name,
      }));
    } catch (err) {
      throw this.internalError("Failed to load admin regions.", err);
    }
  }

  async getWeatherParameters(): Promise<WeatherParameterMetaResult[]> {
    try {
      const rows = await this.weatherParameters.findAllMetricKeys();

      return rows.map((p) => ({
        id: p.id,
        metricKey: p.metricKey,
        unit: p.unit,
        description: p.description,
        category: p.category,
      }));
    } catch (err) {
      throw this.internalError("Failed to load metric keys.", err);
    }
  }
}
