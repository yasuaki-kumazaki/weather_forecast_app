import { repositories } from "../repositories";
import { MetadataService } from "./metadataService";

export interface Services {
  metadataService: MetadataService;
}

export const services: Services = {
  metadataService: new MetadataService(
    repositories.adminRegions,
    repositories.postalRegions,
    repositories.weatherParameters
  ),
};

export { MetadataService };
