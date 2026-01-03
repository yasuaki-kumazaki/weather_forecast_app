// forecastRoutes.ts (minimal & correct)
import { Router } from "express";
import { ForecastController } from "../controllers/aimpulse/forecastController";
import { MeasurementController } from "../controllers/aimpulse/measurementController";

export function createAimpulseRoutes(
  forecastController: ForecastController,
  measurementController: MeasurementController
) {
  const router = Router();

  /**
   * Forecast route
   */
  router.get(
    "/forecast",
    forecastController.getForecast.bind(forecastController)
  );

  /**
   * Current measurement route
   */
  router.get(
    "/current-measurement",
    measurementController.getMeasurements.bind(measurementController)
  );

  return router;
}
