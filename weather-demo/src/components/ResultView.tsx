import { Code, Stack, Text } from "@mantine/core";
import type { ApiOk } from "../api/types";
import {
  isForecastMetricArray,
  isMeasurementMetricArray,
} from "../domain/guards";
import type { Mode } from "../domain/types";
import type { WeatherCodeLookup } from "../domain/weatherCodes";
import { ForecastTable } from "./ForecastTable";
import { MeasurementTable } from "./MeasurementTable";

export function ResultView({
  mode,
  payload,
  weatherCodeLookup,
}: {
  mode: Mode;
  payload: ApiOk<unknown>;
  weatherCodeLookup?: WeatherCodeLookup;
}) {
  return (
    <Stack gap="sm" mt="sm">
      {payload.meta ? (
        <>
          <Text fw={600} size="sm">
            Meta
          </Text>
          <Code block>{JSON.stringify(payload.meta, null, 2)}</Code>
        </>
      ) : null}

      <Text fw={600} size="sm">
        Data
      </Text>

      {mode === "current" && isMeasurementMetricArray(payload.data) ? (
        <MeasurementTable
          metrics={payload.data}
          weatherCodeLookup={weatherCodeLookup}
        />
      ) : mode !== "current" && isForecastMetricArray(payload.data) ? (
        <ForecastTable
          metrics={payload.data}
          weatherCodeLookup={weatherCodeLookup}
        />
      ) : (
        <Code block>{JSON.stringify(payload.data, null, 2)}</Code>
      )}
    </Stack>
  );
}
