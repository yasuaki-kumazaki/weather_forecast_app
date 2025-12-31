import { $Enums } from "@prisma/client";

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
