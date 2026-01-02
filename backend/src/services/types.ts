export type TimeseriesItem = {
  timestamp: string;
  value: number;
};

export type MeasurementResponse = {
  metricKey: string;
  latitude: number;
  longitude: number;
  unit: string;
  description: string;
  measurement: TimeseriesItem;
};
