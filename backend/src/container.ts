import prisma from "../config/prisma";

import { PrismaAdminRegionRepository } from "./repositories/adminRegionRepository";
import { PrismaPostalRegionRepository } from "./repositories/postalRegionsRepository";
import { PrismaWeatherParameterRepository } from "./repositories/weatherParameterRepository";

import { AimpulseClient } from "./api-clients/aimpulseClient";
import { ForecastService } from "./services/forecastService";
import { MeasurementService } from "./services/measurementService";
import { MetadataService } from "./services/metadataService";

import { ForecastController } from "./controllers/aimpulse/forecastController";
import { MeasurementController } from "./controllers/aimpulse/measurementController";
import { MetadataController } from "./controllers/metadataController/metadataController";

export type Container = ReturnType<typeof createContainer>;
export type Controllers = {
  metadataController: MetadataController;
  forecastController: ForecastController;
  measurementController: MeasurementController;
};

/**
 * Composition root / DI container builder.
 *
 * Builds the dependency graph:
 *   prisma -> repositories -> api clients -> services -> controllers
 */
export function createContainer() {
  // --- repositories (DB) ---
  const adminRegionRepository = new PrismaAdminRegionRepository(prisma);
  const postalRegionRepository = new PrismaPostalRegionRepository(prisma);
  const weatherParameterRepository = new PrismaWeatherParameterRepository(
    prisma
  );

  // --- api clients (Aimpulse) ---
  const apiKey = process.env.AIMPULSE_API_KEY ?? "";
  const gpsBaseUrl = process.env.GPS_BASE_URL ?? "";
  const postalBaseUrl = process.env.POSTAL_BASE_URL ?? "";
  const adminBaseUrl = process.env.ADMIN_BASE_URL ?? "";

  // NOTE: Aimpulse endpoints differ by region level (GPS / postal / admin),
  // so we build one client per base URL.
  const aimpulseGpsClient = new AimpulseClient(gpsBaseUrl, apiKey);
  const aimpulsePostalClient = new AimpulseClient(postalBaseUrl, apiKey);
  const aimpulseAdminClient = new AimpulseClient(adminBaseUrl, apiKey);

  // --- services ---
  const metadataService = new MetadataService(
    adminRegionRepository,
    postalRegionRepository,
    weatherParameterRepository
  );
  const measurementService = new MeasurementService(
    adminRegionRepository,
    postalRegionRepository,
    weatherParameterRepository,
    aimpulseAdminClient,
    aimpulsePostalClient,
    aimpulseGpsClient
  );

  /**
   * Forecast/Measurement are currently mocks in your repo (no constructor args).
   * When you implement them, switch to dependency injection:
   *   new ForecastService({ aimpulseGpsClient, aimpulsePostalClient, aimpulseAdminClient, ...repos })
   */
  const forecastService = new ForecastService() as unknown as ForecastService;

  // --- controllers ---
  const metadataController = new MetadataController(metadataService);
  const forecastController = new ForecastController(forecastService);
  const measurementController = new MeasurementController(measurementService);

  return {
    prisma,
    repositories: {
      adminRegionRepository,
      postalRegionRepository,
      weatherParameterRepository,
    },
    clients: {
      aimpulseGpsClient,
      aimpulsePostalClient,
      aimpulseAdminClient,
    },
    services: {
      metadataService,
      forecastService,
      measurementService,
    },
    controllers: {
      metadataController,
      forecastController,
      measurementController,
    },
  };
}
