import { Card, Stack, Table, Text } from "@mantine/core";
import type { ForecastMetric } from "../api/types";

export function ForecastTable({ metrics }: { metrics: ForecastMetric[] }) {
  return (
    <Stack gap="md">
      {metrics.map((m) => (
        <Card key={m.metricKey} withBorder radius="md" p="sm">
          <Text fw={700}>
            {m.metricKey}{" "}
            <Text span fw={400} c="dimmed">
              ({m.unit})
            </Text>
          </Text>

          {m.description ? (
            <Text size="sm" c="dimmed">
              {m.description}
            </Text>
          ) : null}

          <Table mt="sm" striped highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Timestamp</Table.Th>
                <Table.Th>Value</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {m.forecast.slice(0, 80).map((p) => (
                <Table.Tr key={p.timestamp}>
                  <Table.Td>{p.timestamp}</Table.Td>
                  <Table.Td>{p.value}</Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>

          {m.forecast.length > 80 ? (
            <Text size="xs" c="dimmed" mt="xs">
              Showing first 80 rows…
            </Text>
          ) : null}
        </Card>
      ))}
    </Stack>
  );
}
