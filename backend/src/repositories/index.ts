import prisma from "../../config/prisma";
import {
  AdminRegionRepository,
  PrismaAdminRegionRepository,
} from "./adminRegionRepository";
import {
  PostalRegionRepository,
  PrismaPostalRegionRepository,
} from "./postalRegionsRepository";
import {
  PrismaWeatherParameterRepository,
  WeatherParameterRepository,
} from "./weatherParameterRepository";

export interface Repositories {
  weatherParameters: WeatherParameterRepository;
  adminRegions: AdminRegionRepository;
  postalRegions: PostalRegionRepository;
}

export const repositories: Repositories = {
  weatherParameters: new PrismaWeatherParameterRepository(prisma),
  adminRegions: new PrismaAdminRegionRepository(prisma),
  postalRegions: new PrismaPostalRegionRepository(prisma),
};

export {
  AdminRegionRepository,
  PostalRegionRepository,
  WeatherParameterRepository,
};
