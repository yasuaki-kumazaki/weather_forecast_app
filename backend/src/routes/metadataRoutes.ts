// forecastRoutes.ts (minimal & correct)
import { Router } from "express";
import { createControllers } from "../controllers";

export function createMetadataRoutes() {
  const router = Router();

  const { metadataController } = createControllers();

  /**
   * Metadata routes
   */
  router.get("/weather-parameters", metadataController.listWeatherParameters);
  router.get("/admin-regions", metadataController.listAdminRegions);
  router.get("/postal-regions", metadataController.listPostalRegions);

  return router;
}
