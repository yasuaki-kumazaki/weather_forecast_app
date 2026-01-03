import prisma from "../config/prisma";

import { PrismaAdminRegionRepository } from "./repositories/adminRegionRepository";
import { PrismaPostalRegionRepository } from "./repositories/postalRegionsRepository";
import { PrismaWeatherParameterRepository } from "./repositories/weatherParameterRepository";

import { AimpulseClient } from "./api-clients/aimpulseClient";
import { ForecastService } from "./services/forecastService";
import { MeasurementService } from "./services/measurementService";
import { MetadataService } from "./services/metadataService";

import { env } from "./config/env";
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
  const apiKey = env.aimpulseApiKey ?? "";
  const gpsBaseUrl = env.gpsBaseUrl ?? "";
  const postalBaseUrl = env.postalBaseUrl ?? "";
  const adminBaseUrl = env.adminBaseUrl ?? "";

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
  const forecastService = new ForecastService(
    adminRegionRepository,
    postalRegionRepository,
    weatherParameterRepository,
    aimpulseAdminClient,
    aimpulsePostalClient,
    aimpulseGpsClient
  );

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
