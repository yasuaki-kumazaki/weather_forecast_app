import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { env } from "./config/env";
import { createContainer } from "./container";
import { errorHandler } from "./middlewares/errorHandler";
import { createApiRouter } from "./routes";

import path from "path";
import swaggerUi from "swagger-ui-express";
import YAML from "yamljs";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
const container = createContainer();
app.use("/api", createApiRouter(container.controllers));

const swaggerDocument = YAML.load(path.join(__dirname, "../docs/openapi.yaml"));
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use((req, res) => {
  return res.status(404).json({
    ok: false,
    error: { code: "NOT_FOUND", message: "Route not found." },
  });
});

app.use(errorHandler);

const PORT = env.port;

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

async function shutdown(signal: string) {
  console.log(`[SHUTDOWN] ${signal}`);
  server.close(async () => {
    try {
      await container.prisma.$disconnect();
      console.log("[SHUTDOWN] Prisma disconnected");
    } finally {
      process.exit(0);
    }
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("unhandledRejection", (e) => {
  console.error("[UNHANDLED_REJECTION]", e);
});
process.on("uncaughtException", (e) => {
  console.error("[UNCAUGHT_EXCEPTION]", e);
});
