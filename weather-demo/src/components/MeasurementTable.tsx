import { Stack, Table, Text } from "@mantine/core";
import type { MeasurementMetric } from "../api/types";

export function MeasurementTable({
  metrics,
}: {
  metrics: MeasurementMetric[];
}) {
  const first = metrics[0];

  return (
    <Stack gap="sm">
      <Text size="sm" c="dimmed">
        Location: {first.latitude}, {first.longitude}
      </Text>

      <Table striped highlightOnHover>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Metric</Table.Th>
            <Table.Th>Description</Table.Th>
            <Table.Th>Timestamp</Table.Th>
            <Table.Th>Value</Table.Th>
            <Table.Th>Unit</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {metrics.map((m) => (
            <Table.Tr key={m.metricKey}>
              <Table.Td>{m.metricKey}</Table.Td>
              <Table.Td>{m.description ?? "-"}</Table.Td>
              <Table.Td>{m.measurement.timestamp}</Table.Td>
              <Table.Td>{m.measurement.value}</Table.Td>
              <Table.Td>{m.unit}</Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>
    </Stack>
  );
}
