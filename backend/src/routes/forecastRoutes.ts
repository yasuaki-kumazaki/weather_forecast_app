// forecastRoutes.ts (minimal & correct)
import { Router } from "express";

export function createForecastRoutes() {
  const router = Router();

  /**
   * Metadata routes
   */
  router.get("/metadata/weather-parameters", (_req, res) =>
    res.status(501).json({ error: "Not implemented" })
  );

  router.get("/metadata/admin-regions", (_req, res) =>
    res.status(501).json({ error: "Not implemented" })
  );

  router.get("/metadata/postal-regions", (_req, res) =>
    res.status(501).json({ error: "Not implemented" })
  );

  /**
   * Forecast route
   */
  router.get("/forecast", (_req, res) =>
    res.status(501).json({ error: "Not implemented" })
  );

  /**
   * Current measurement route
   */
  router.get("/current-measurement", (_req, res) =>
    res.status(501).json({ error: "Not implemented" })
  );

  return router;
}
