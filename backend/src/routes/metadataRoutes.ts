// forecastRoutes.ts (minimal & correct)
import { Router } from "express";
import { MetadataController } from "../controllers/metadataController/metadataController";

export function createMetadataRoutes(controller: MetadataController) {
  const router = Router();

  /**
   * Metadata routes
   */
  router.get("/admin-regions", controller.listAdminRegions.bind(controller));
  router.get("/postal-regions", controller.listPostalRegions.bind(controller));
  router.get(
    "/weather-parameters",
    controller.listWeatherParameters.bind(controller)
  );
  router.get("/weather-codes", controller.listWeatherCodes.bind(controller));

  return router;
}
