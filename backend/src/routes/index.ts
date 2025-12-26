import { Router } from "express";
import { createForecastRoutes } from "./forecastRoutes";

export function createApiRouter() {
  const router = Router();

  router.get("/", (_req, res) => {
    res.json({ ok: true });
  });

  router.use("/", createForecastRoutes());

  return router;
}
