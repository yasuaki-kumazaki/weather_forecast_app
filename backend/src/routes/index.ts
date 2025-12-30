import { Router } from "express";
import { createAimpulseRoutes } from "./aimpulseRoutes";
import { createMetadataRoutes } from "./metadataRoutes";

export function createApiRouter() {
  const router = Router();

  router.get("/", (_req, res) => {
    res.json({ ok: true });
  });

  router.use("", createAimpulseRoutes());
  router.use("/metadata", createMetadataRoutes());

  return router;
}
