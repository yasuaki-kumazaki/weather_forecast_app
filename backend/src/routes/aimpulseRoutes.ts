// forecastRoutes.ts (minimal & correct)
import { Router } from "express";
import { createControllers } from "../controllers";

export function createAimpulseRoutes() {
  const router = Router();

  /**
   * Forecast route
   */
  const { forecastController } = createControllers();
  router.get("/forecast", forecastController.getForecast);

  /**
   * Current measurement route
   */
  const { measurementController } = createControllers();
  router.get("/current-measurement", measurementController.getMeasurements);

  return router;
}
