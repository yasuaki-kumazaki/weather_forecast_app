import type { ApiErr, ApiOk, WeatherParamMeta } from "./types";

export class ApiClient {
  private readonly baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private url(path: string) {
    return `${this.baseUrl}${path}`;
  }

  async getOk<T>(pathWithQuery: string): Promise<ApiOk<T>> {
    const res = await fetch(this.url(pathWithQuery));
    const json: ApiOk<T> | ApiErr = await res.json();

    if (!res.ok || !json.ok) {
      const err = json.ok
        ? { code: "HTTP_ERROR", message: res.statusText }
        : json.error;
      throw new Error(`${err.code}: ${err.message}`);
    }
    return json;
  }

  getWeatherParameters() {
    return this.getOk<WeatherParamMeta[]>("/metadata/weather-parameters");
  }

  getForecast(query: URLSearchParams) {
    return this.getOk<unknown>(`/forecast?${query.toString()}`);
  }

  getCurrentMeasurement(query: URLSearchParams) {
    return this.getOk<unknown>(`/current-measurement?${query.toString()}`);
  }
}
