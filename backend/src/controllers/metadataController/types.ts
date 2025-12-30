import { $Enums } from "@prisma/client";

export type MetadataQuery = {
  q?: string | number;
  page?: number;
  limit?: number;
};

export interface MetadataService {
  getWeatherParameters(query: MetadataQuery): Promise<unknown>;
  getPostalRegions(query: MetadataQuery): Promise<unknown>;
  getAdminRegions(query: MetadataQuery): Promise<unknown>;
}

export type WeatherParameterMetaResult = {
  id: string;
  metricKey: string;
  unit: string | null;
  description: string;
  category: $Enums.ParameterCategory;
};

export type RegionMetaResult = {
  id: string; // internal UUID exposed to external systems
  name: string; // admin region name OR postal code string
};
