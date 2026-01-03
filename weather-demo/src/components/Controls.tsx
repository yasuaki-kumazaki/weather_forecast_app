import {
  Button,
  Card,
  Code,
  Group,
  MultiSelect,
  NumberInput,
  SegmentedControl,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import type { WeatherParamMeta } from "../api/types";
import type { LocationMode } from "../domain/location";
import type { Mode } from "../domain/types";

type Props = {
  mode: Mode;
  setMode: (m: Mode) => void;

  locationMode: LocationMode;
  setLocationMode: (m: LocationMode) => void;

  lat: number | undefined;
  setLat: (v: number | undefined) => void;

  lon: number | undefined;
  setLon: (v: number | undefined) => void;

  postalCode: string;
  setPostalCode: (v: string) => void;

  adminRegion: string;
  setAdminRegion: (v: string) => void;

  metricKeys: string[];
  setMetricKeys: (v: string[]) => void;

  paramsMeta?: WeatherParamMeta[] | null;
  paramsMetaLoading: boolean;
  paramsMetaError: boolean;

  canFetch: boolean;
  onFetch: () => void;

  requestUrl?: string | null;
};

export function Controls(props: Props) {
  const metricOptions =
    props.paramsMeta?.map((m) => ({
      value: m.metricKey,
      label: m.unit ? `${m.metricKey} (${m.unit})` : m.metricKey,
    })) ?? [];

  return (
    <Card withBorder radius="md" p="md">
      <Stack gap="sm">
        <SegmentedControl
          value={props.mode}
          onChange={(v) => props.setMode(v as Mode)}
          data={[
            { value: "current", label: "Current" },
            { value: "next24h", label: "Next 24h" },
            { value: "next7d", label: "Next 7d" },
          ]}
        />

        <SegmentedControl
          value={props.locationMode}
          onChange={(v) => props.setLocationMode(v as LocationMode)}
          data={[
            { value: "gps", label: "GPS" },
            { value: "postalCode", label: "Postal code" },
            { value: "adminRegion", label: "Admin region" },
          ]}
        />

        {props.locationMode === "gps" ? (
          <Group grow align="flex-end">
            <NumberInput
              label="Latitude"
              value={props.lat}
              onChange={(v) =>
                props.setLat(typeof v === "number" ? v : undefined)
              }
              decimalScale={6}
            />
            <NumberInput
              label="Longitude"
              value={props.lon}
              onChange={(v) =>
                props.setLon(typeof v === "number" ? v : undefined)
              }
              decimalScale={6}
            />
          </Group>
        ) : props.locationMode === "postalCode" ? (
          <TextInput
            label="Postal code"
            value={props.postalCode}
            onChange={(e) => props.setPostalCode(e.currentTarget.value)}
            placeholder="e.g. 20095"
          />
        ) : (
          <TextInput
            label="Admin region"
            value={props.adminRegion}
            onChange={(e) => props.setAdminRegion(e.currentTarget.value)}
            placeholder="e.g. Hamburg"
          />
        )}

        <MultiSelect
          label="Metric keys (optional)"
          placeholder={
            props.paramsMetaLoading
              ? "Loading…"
              : props.paramsMetaError
              ? "Metadata endpoint unavailable (still ok)"
              : "Pick metrics"
          }
          data={metricOptions}
          value={props.metricKeys}
          onChange={props.setMetricKeys}
          searchable
          clearable
        />

        <Group justify="space-between" mt="xs">
          <Button disabled={!props.canFetch} onClick={props.onFetch}>
            Fetch
          </Button>

          {props.requestUrl ? (
            <Text size="sm" c="dimmed">
              Request: <Code>{props.requestUrl}</Code>
            </Text>
          ) : null}
        </Group>
      </Stack>
    </Card>
  );
}
