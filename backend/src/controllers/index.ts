import { ForecastService } from "../services/ForecastService";
import { MeasurementService } from "../services/MeasurementService";
import { MetadataService } from "../services/MetadataService";
import { ForecastController } from "./aimpulse/forecastController/ForecastController";
import { MeasurementController } from "./aimpulse/measurementController/MeasurementController";
import { MetadataController } from "./metadataController/MetadataController";

export function createControllers() {
  const metadataService = new MetadataService();
  const forecastService = new ForecastService();
  const measurementService = new MeasurementService();

  const metadataController = new MetadataController(metadataService);
  const forecastController = new ForecastController(forecastService);
  const measurementController = new MeasurementController(measurementService);

  return { metadataController, forecastController, measurementController };
}
