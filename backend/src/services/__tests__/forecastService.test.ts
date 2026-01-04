import { describe, expect, it, vi } from "vitest";
import { ForecastService } from "../forecastService";

// Minimal “repo” mocks
const adminRegions = { findByName: vi.fn() };
const postalRegions = { findByName: vi.fn() };
const weatherParameters = {
  findManyByMetricKeys: vi.fn(),
  findAllMetricKeys: vi.fn(),
};

// Minimal “client” mocks
const adminClient = { fetchForecast: vi.fn() };
const postalClient = { fetchForecast: vi.fn() };
const gpsClient = { fetchForecast: vi.fn() };

function makeService() {
  return new ForecastService(
    adminRegions as any,
    postalRegions as any,
    weatherParameters as any,
    adminClient as any,
    postalClient as any,
    gpsClient as any
  );
}

describe("ForecastService", () => {
  it("returns [] when no parameters exist for that region level", async () => {
    weatherParameters.findAllMetricKeys.mockResolvedValueOnce([]);
    const svc = makeService();

    const res = await svc.getForecast({ lat: 53.55, lon: 10.0 } as any);

    expect(res).toEqual([]);
    expect(gpsClient.fetchForecast).not.toHaveBeenCalled();
  });

  it("throws NOT_FOUND when admin region does not exist", async () => {
    adminRegions.findByName.mockResolvedValueOnce(null);
    weatherParameters.findAllMetricKeys.mockResolvedValueOnce([
      {
        metricKey: "temperature",
        providerTag: "tag",
        unit: "K",
        description: "d",
      },
    ]);

    const svc = makeService();

    await expect(
      svc.getForecast({ adminRegion: "NoSuchRegion" } as any)
    ).rejects.toMatchObject({
      code: "NOT_FOUND",
      status: 404,
    });
  });

  it("uses gps client when lat/lon provided", async () => {
    weatherParameters.findAllMetricKeys.mockResolvedValueOnce([
      {
        metricKey: "temperature",
        providerTag: "tag",
        unit: "K",
        description: "d",
      },
    ]);

    gpsClient.fetchForecast.mockResolvedValueOnce({
      tag: [{ ts: "2025-01-01T00:00:00Z", value: 280 }],
    });

    const svc = makeService();
    const res = await svc.getForecast({ lat: 53.55, lon: 10.0 } as any);

    expect(gpsClient.fetchForecast).toHaveBeenCalledTimes(1);
    expect(res[0].metricKey).toBe("temperature");
    expect(res[0].forecast.length).toBeGreaterThan(0);
  });
});
