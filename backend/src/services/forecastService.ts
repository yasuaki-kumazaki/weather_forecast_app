import { ForecastQuery } from "../controllers/aimpulse/types";

export interface ForecastService {
  getForecast(query: ForecastQuery): Promise<unknown>;
}

export class ForecastService implements ForecastService {
  async getForecast() {
    return {
      message: "mock metadata",
      items: [],
      total: 0,
      page: 1,
      limit: 20,
    };
  }
}
