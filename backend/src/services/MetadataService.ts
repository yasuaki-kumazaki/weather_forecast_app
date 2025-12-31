import { AdminRegion, PostalRegion, WeatherParameter } from "@prisma/client";
import {
  AdminRegionRepository,
  PostalRegionRepository,
  WeatherParameterRepository,
} from "../repositories";
import { BaseService } from "./BaseService";

export interface MetadataService {
  getAdminRegions(): Promise<AdminRegion[]>;
  getPostalRegions(): Promise<PostalRegion[]>;
  getWeatherParameters(): Promise<WeatherParameter[]>;
}

export class MetadataService extends BaseService implements MetadataService {
  constructor(
    private readonly adminRegions: AdminRegionRepository,
    private readonly postalRegions: PostalRegionRepository,
    private readonly weatherParameters: WeatherParameterRepository
  ) {
    super();
  }
  async getAdminRegions(): Promise<AdminRegion[]> {
    try {
      return this.adminRegions.findAll();
    } catch (err) {
      throw this.internalError("Failed to load admin regions.", err);
    }
  }

  async getPostalRegions(): Promise<PostalRegion[]> {
    try {
      return this.postalRegions.findAll();
    } catch (err) {
      throw this.internalError("Failed to load admin regions.", err);
    }
  }

  async getWeatherParameters(): Promise<WeatherParameter[]> {
    try {
      return this.weatherParameters.findAllMetricKeys();
    } catch (err) {
      throw this.internalError("Failed to load metric keys.", err);
    }
  }
}
