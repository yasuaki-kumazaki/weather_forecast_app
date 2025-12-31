import {
  // MetadataQuery,
  RegionMetaResult,
  WeatherParameterMetaResult,
} from "../controllers/metadataController/types";
import { repositories } from "../repositories";
import { BaseService } from "./BaseService";

export interface MetadataService {
  getAdminRegions(): Promise<RegionMetaResult[]>;
  getPostalRegions(): Promise<RegionMetaResult[]>;
  getWeatherParameters(): Promise<WeatherParameterMetaResult[]>;
}

export class MetadataService extends BaseService implements MetadataService {
  async getAdminRegions(): Promise<RegionMetaResult[]> {
    try {
      const rows = await repositories.adminRegions.findAll();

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
      const rows = await repositories.postalRegions.findAll();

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
      const rows = await repositories.weatherParameters.findAllMetricKeys();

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
