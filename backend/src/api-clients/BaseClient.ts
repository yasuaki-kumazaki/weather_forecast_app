import axios, { AxiosInstance } from "axios";
import qs from "qs";

export class ApiClientError extends Error {
  constructor(
    message: string,
    public readonly statusCode?: number,
    public readonly cause?: unknown
  ) {
    super(message);
    this.name = "ApiClientError";
  }
}

export class BaseClient {
  protected readonly http: AxiosInstance;

  constructor(baseUrl: string, defaultHeaders?: Record<string, string>) {
    this.http = axios.create({
      baseURL: baseUrl,
      timeout: 20_000,
      headers: defaultHeaders,
      paramsSerializer: (params) =>
        qs.stringify(params, { arrayFormat: "repeat", encodeValuesOnly: true }),
    });
  }

  protected async get<T>(
    url: string,
    params?: Record<string, unknown>
  ): Promise<T> {
    try {
      const fullUrl = this.http.getUri({ url, params });
      console.log("[AIMPULSE URL]", fullUrl);
      const res = await this.http.get<T>(url, { params });
      return res.data;
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const status = err.response?.status;

        const reason =
          status !== undefined
            ? `HTTP ${status}`
            : err.code
            ? `Axios code ${err.code}`
            : "Unknown axios error";

        throw new ApiClientError(`GET ${url} failed (${reason})`, status, err);
      }
      throw err;
    }
  }
}
