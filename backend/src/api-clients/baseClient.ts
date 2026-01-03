import axios, { AxiosInstance } from "axios";
import qs from "qs";
import { backoffMs, shouldRetry, sleep } from "./helpers";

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
    const maxAttempts = 3;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        const res = await this.http.get<T>(url, { params });
        return res.data;
      } catch (err: unknown) {
        const lastAttempt = attempt === maxAttempts;

        if (!lastAttempt && shouldRetry(err)) {
          await sleep(backoffMs(attempt));
          continue;
        }

        if (axios.isAxiosError(err)) {
          const status = err.response?.status;
          const reason =
            status !== undefined
              ? `HTTP ${status}`
              : err.code
              ? `Axios code ${err.code}`
              : "Unknown axios error";

          throw new ApiClientError(
            `GET ${url} failed (${reason})`,
            status,
            err
          );
        }

        throw err;
      }
    }

    // unreachable, but TS-friendly
    throw new ApiClientError(`GET ${url} failed`, undefined);
  }
}
