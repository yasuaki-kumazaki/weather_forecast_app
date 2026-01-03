import {
  AppShell,
  Card,
  Code,
  Container,
  Group,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { useQuery } from "@tanstack/react-query";
import React from "react";

import { ApiClient } from "./api/client";
import type { ApiOk } from "./api/types";
import { Controls } from "./components/Controls";
import { ResultView } from "./components/ResultView";
import type { LocationMode } from "./domain/location";
import {
  AdminRegionLocation,
  GpsLocation,
  PostalCodeLocation,
} from "./domain/location";
import { WeatherRequest } from "./domain/request";
import type { Mode } from "./domain/types";

import { buildWeatherCodeLookup } from "./domain/weatherCodes";

const API_BASE: string = import.meta.env.VITE_API_BASE_URL ?? "";
const api = new ApiClient(API_BASE);

export default function App() {
  const [mode, setMode] = React.useState<Mode>("current");
  const [metricKeys, setMetricKeys] = React.useState<string[]>([]);

  const [locationMode, setLocationMode] = React.useState<LocationMode>("gps");
  const [lat, setLat] = React.useState<number | undefined>(53.5511);
  const [lon, setLon] = React.useState<number | undefined>(9.9937);
  const [postalCode, setPostalCode] = React.useState("");
  const [adminRegion, setAdminRegion] = React.useState("");

  const [submitted, setSubmitted] = React.useState<WeatherRequest | null>(null);

  const paramsMetaQuery = useQuery({
    queryKey: ["weather-parameters"],
    queryFn: () => api.getWeatherParameters(),
    retry: false,
  });

  /** NEW: fetch weather codes */
  const weatherCodesQuery = useQuery({
    queryKey: ["weather-codes"],
    queryFn: () => api.getWeatherCodes(),
    retry: false,
    staleTime: 1000 * 60 * 60 * 24, // 24h
  });

  const weatherCodeLookup = React.useMemo(() => {
    const codes = weatherCodesQuery.data?.data;
    return codes ? buildWeatherCodeLookup(codes) : undefined;
  }, [weatherCodesQuery.data]);

  const currentLocation = React.useMemo(() => {
    if (locationMode === "gps") return new GpsLocation(lat, lon);
    if (locationMode === "postalCode")
      return new PostalCodeLocation(postalCode);
    return new AdminRegionLocation(adminRegion);
  }, [locationMode, lat, lon, postalCode, adminRegion]);

  const draftRequest = React.useMemo(() => {
    return new WeatherRequest(mode, currentLocation, metricKeys);
  }, [mode, currentLocation, metricKeys]);

  const canFetch = draftRequest.isValid();

  const requestUrl = React.useMemo(() => {
    if (!submitted) return null;
    return API_BASE + submitted.buildPathWithQuery();
  }, [submitted]);

  const dataQuery = useQuery({
    queryKey: ["demo", requestUrl],
    enabled: !!submitted,
    queryFn: async (): Promise<ApiOk<unknown>> => {
      if (!submitted) throw new Error("No request");
      const query = submitted.buildQuery();
      return submitted.mode === "current"
        ? api.getCurrentMeasurement(query)
        : api.getForecast(query);
    },
  });

  return (
    <AppShell header={{ height: 60 }} padding="md">
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Title order={4}>Weather Demo</Title>
          <Text size="sm" c="dimmed">
            API: <Code>{API_BASE || "(set VITE_API_BASE_URL)"}</Code>
          </Text>
        </Group>
      </AppShell.Header>

      <AppShell.Main>
        <Container size="md">
          <Stack gap="md">
            <Controls
              mode={mode}
              setMode={setMode}
              locationMode={locationMode}
              setLocationMode={setLocationMode}
              lat={lat}
              setLat={setLat}
              lon={lon}
              setLon={setLon}
              postalCode={postalCode}
              setPostalCode={setPostalCode}
              adminRegion={adminRegion}
              setAdminRegion={setAdminRegion}
              metricKeys={metricKeys}
              setMetricKeys={setMetricKeys}
              paramsMeta={paramsMetaQuery.data?.data ?? null}
              paramsMetaLoading={paramsMetaQuery.isLoading}
              paramsMetaError={paramsMetaQuery.isError}
              canFetch={canFetch}
              onFetch={() => setSubmitted(draftRequest)}
              requestUrl={requestUrl}
            />

            <Card withBorder radius="md" p="md">
              <Title order={5}>Result</Title>

              {!submitted ? (
                <Text c="dimmed" mt="sm">
                  Select location + mode and click Fetch.
                </Text>
              ) : dataQuery.isLoading ? (
                <Text mt="sm">Loading…</Text>
              ) : dataQuery.isError ? (
                <Text mt="sm" c="red">
                  {(dataQuery.error as Error).message}
                </Text>
              ) : dataQuery.data ? (
                <ResultView
                  mode={submitted.mode}
                  payload={dataQuery.data}
                  weatherCodeLookup={weatherCodeLookup}
                />
              ) : null}
            </Card>
          </Stack>
        </Container>
      </AppShell.Main>
    </AppShell>
  );
}
