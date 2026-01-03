import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { env } from "./config/env";
import { createContainer } from "./container";
import { createApiRouter } from "./routes";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
const container = createContainer();
app.use("/api", createApiRouter(container.controllers));

const PORT = env.port;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
