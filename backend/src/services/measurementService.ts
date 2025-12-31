import { MeasurementQuery } from "../controllers/aimpulse/types";

export interface MeasurementService {
  getMeasurements(query: MeasurementQuery): Promise<unknown>;
}

export class MeasurementService implements MeasurementService {
  async getMeasurements() {
    return {
      message: "mock metadata",
      items: [],
      total: 0,
      page: 1,
      limit: 20,
    };
  }
}
