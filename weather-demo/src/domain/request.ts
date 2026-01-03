import type { LocationInput } from "./location";
import type { Mode } from "./types";

export class WeatherRequest {
  declare readonly mode: Mode;
  declare readonly location: LocationInput;
  declare readonly metricKeys: string[];

  constructor(mode: Mode, location: LocationInput, metricKeys: string[]) {
    this.mode = mode;
    this.location = location;
    this.metricKeys = metricKeys;
  }

  isValid() {
    return this.location.isValid();
  }

  buildQuery(): URLSearchParams {
    const q = this.location.toQueryParams();
    for (const k of this.metricKeys) q.append("metricKeys", k);

    if (this.mode === "next24h") q.set("timeDuration", "P+1d");
    if (this.mode === "next7d") q.set("timeDuration", "P+7d");

    return q;
  }

  buildPath(): "/current-measurement" | "/forecast" {
    return this.mode === "current" ? "/current-measurement" : "/forecast";
  }

  buildPathWithQuery(): string {
    const path = this.buildPath();
    const query = this.buildQuery().toString();
    return `${path}?${query}`;
  }
}
