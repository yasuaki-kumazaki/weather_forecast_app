import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { repositories } from "./repositories";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running");
});

// quick debug endpoint – can be removed later
app.get("/debug/parameters", async (_req, res) => {
  const params = await repositories.weatherParameters.findAllActive();
  res.json(params.slice(0, 5)); // just first 5
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
