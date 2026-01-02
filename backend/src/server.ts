import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { createContainer } from "./container";
import { createApiRouter } from "./routes";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
const container = createContainer();
app.use("/api", createApiRouter(container.controllers));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
