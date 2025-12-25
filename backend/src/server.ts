import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { AimpulseClient } from "./api-clients/AimpulseClient";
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

const gpsClient = new AimpulseClient(
  process.env.GPS_BASE_URL!,
  process.env.AIMPULSE_API_KEY!
);
const adminClient = new AimpulseClient(
  process.env.ADMIN_BASE_URL!,
  process.env.AIMPULSE_API_KEY!
);
const postalClient = new AimpulseClient(
  process.env.POSTAL_BASE_URL!,
  process.env.AIMPULSE_API_KEY!
);

app.get("/debug/forecast/gps", async (_req, res) => {
  const params = await gpsClient.fetchForecastByGps({
    lat: 53,
    lon: 9,
    providerTags: ["dwdweather:ttt"],
    start: "PT+1h", // the next hour in mins
  });
  res.json(params);
});

app.get("/debug/forecast/postal", async (_req, res) => {
  const params = await postalClient.fetchForecastByPostalRegion({
    stationUuid: "156e1afb-8b11-4950-b81d-02bc477a45f3",
    providerTags: ["dwdweatherpostal:ttt"],
    start: "P+1d", // next 24h
  });
  res.json(params);
});

app.get("/debug/forecast/admin", async (_req, res) => {
  const params = await adminClient.fetchForecastByAdminRegion({
    stationUuid: "a54bc1a1-b15f-4cff-88e7-f70c356fb64d",
    providerTags: ["dwdweatheradmin:ttt"],
    start: "P+7d", // next 7 days
  });
  res.json(params);
});

app.get("/debug/measurement/gps", async (_req, res) => {
  const params = await gpsClient.fetchCurrentMeasurementByGps({
    lat: 53,
    lon: 9,
  });
  res.json(params);
});

app.get("/debug/measurement/postal", async (_req, res) => {
  const params = await postalClient.fetchCurrentMeasurementByPostalRegion({
    stationUuid: "156e1afb-8b11-4950-b81d-02bc477a45f3",
  });
  res.json(params);
});

app.get("/debug/measurement/admin", async (_req, res) => {
  const params = await adminClient.fetchCurrentMeasurementByAdminRegion({
    stationUuid: "a54bc1a1-b15f-4cff-88e7-f70c356fb64d",
  });
  res.json(params);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
