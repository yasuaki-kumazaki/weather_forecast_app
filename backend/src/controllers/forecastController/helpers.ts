import type { LocationInput, TimeRange } from "./types";

export type LocationParseResult =
  | { ok: true; location: LocationInput }
  | { ok: false; code: "BAD_REQUEST"; message: string; details?: unknown };

export type TimeRangeParseResult =
  | { ok: true; range: TimeRange }
  | { ok: false; code: "BAD_REQUEST"; message: string; details?: unknown };

export function parseLocation(args: {
  postalCode?: string;
  adminRegion?: string;
  lat?: number;
  lon?: number;
  received?: unknown;
}): LocationParseResult {
  const { postalCode, adminRegion, lat, lon, received } = args;

  const hasPostalCode = typeof postalCode === "string" && postalCode.length > 0;
  const hasAdminRegion =
    typeof adminRegion === "string" && adminRegion.length > 0;
  const hasGPS = typeof lat === "number" && typeof lon === "number";

  const locationInputs = [hasPostalCode, hasAdminRegion, hasGPS].filter(
    Boolean
  ).length;

  if (locationInputs === 0) {
    return {
      ok: false,
      code: "BAD_REQUEST",
      message:
        "One location input is required: postalCode OR adminRegion OR (lat and lon).",
      details: { received },
    };
  }

  if (locationInputs > 1) {
    return {
      ok: false,
      code: "BAD_REQUEST",
      message:
        "Provide only one location input: postalCode OR adminRegion OR (lat and lon).",
      details: { received },
    };
  }

  const location: LocationInput = hasPostalCode
    ? { postalCode: postalCode! }
    : hasAdminRegion
    ? { adminRegion: adminRegion! }
    : { lat: lat!, lon: lon! };

  return { ok: true, location };
}

export function parseTimeRange(args: {
  from?: string;
  to?: string;
  timeDuration?: string;
  received?: unknown;
}): TimeRangeParseResult {
  const { from, to, timeDuration, received } = args;

  const hasFrom = typeof from === "string" && from.length > 0;
  const hasTo = typeof to === "string" && to.length > 0;
  const hasDuration =
    typeof timeDuration === "string" && timeDuration.length > 0;

  if (hasDuration && (hasFrom || hasTo)) {
    return {
      ok: false,
      code: "BAD_REQUEST",
      message: "Use either (from+to) OR timeDuration, not both.",
      details: { received },
    };
  }

  if (hasFrom !== hasTo) {
    return {
      ok: false,
      code: "BAD_REQUEST",
      message: "Both 'from' and 'to' must be provided together.",
      details: { received },
    };
  }

  if (!hasDuration && !hasFrom) {
    return {
      ok: false,
      code: "BAD_REQUEST",
      message: "Provide either (from+to) OR timeDuration.",
      details: { received },
    };
  }

  const range: TimeRange = hasDuration
    ? { timeDuration: timeDuration! }
    : { from: from!, to: to! };

  return { ok: true, range };
}

// Small type guard so controller can decide between ok() and paginated()
export function isPaginatedResult(x: unknown): x is {
  items: unknown[];
  total: number;
  page: number;
  limit: number;
} {
  if (!x || typeof x !== "object") return false;
  return (
    "items" in x &&
    "total" in x &&
    "page" in x &&
    "limit" in x &&
    Array.isArray((x as any).items) &&
    typeof (x as any).total === "number" &&
    typeof (x as any).page === "number" &&
    typeof (x as any).limit === "number"
  );
}
