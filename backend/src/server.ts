import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { env } from "./config/env";
import { createContainer } from "./container";
import { errorHandler } from "./middlewares/errorHandler";
import { createApiRouter } from "./routes";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
const container = createContainer();
app.use("/api", createApiRouter(container.controllers));

app.use((req, res) => {
  return res.status(404).json({
    ok: false,
    error: { code: "NOT_FOUND", message: "Route not found." },
  });
});

app.use(errorHandler);

const PORT = env.port;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
