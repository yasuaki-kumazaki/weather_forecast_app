import { Router } from "express";
import { Controllers } from "../container";
import { createAimpulseRoutes } from "./aimpulseRoutes";
import { createMetadataRoutes } from "./metadataRoutes";

export function createApiRouter(controllers: Controllers) {
  const router = Router();

  router.get("/", (_req, res) => {
    res.json({ ok: true });
  });
  router.use(
    "",
    createAimpulseRoutes(
      controllers.forecastController,
      controllers.measurementController
    )
  );
  router.use("/metadata", createMetadataRoutes(controllers.metadataController));

  return router;
}
