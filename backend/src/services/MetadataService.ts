import { MetadataQuery } from "../controllers/metadataController/types";

export interface MetadataService {
  getWeatherParameters(query: MetadataQuery): Promise<unknown>;
  getPostalRegions(query: MetadataQuery): Promise<unknown>;
  getAdminRegions(query: MetadataQuery): Promise<unknown>;
}

export class MetadataService implements MetadataService {
  async getWeatherParameters() {
    return {
      message: "mock metadata",
      items: [],
      total: 0,
      page: 1,
      limit: 20,
    };
  }

  async getPostalRegions() {
    return {
      message: "mock metadata",
      items: [],
      total: 0,
      page: 1,
      limit: 20,
    };
  }

  async getAdminRegions() {
    return {
      message: "mock metadata",
      items: [],
      total: 0,
      page: 1,
      limit: 20,
    };
  }
}
