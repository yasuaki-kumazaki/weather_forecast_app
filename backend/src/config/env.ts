import dotenv from "dotenv";

dotenv.config();

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

function numberEnv(name: string, fallback: number): number {
  const raw = process.env[name];
  if (!raw) return fallback;
  const n = Number(raw);
  if (Number.isNaN(n)) throw new Error(`Env var ${name} must be a number`);
  return n;
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: numberEnv("PORT", 3000),
  databaseUrl: requireEnv("DATABASE_URL"),
  aimpulseApiKey: requireEnv("AIMPULSE_API_KEY"),
  adminBaseUrl: requireEnv("ADMIN_BASE_URL"),
  gpsBaseUrl: requireEnv("GPS_BASE_URL"),
  postalBaseUrl: requireEnv("POSTAL_BASE_URL"),
  metadataCacheTtlSeconds: Number(
    process.env.METADATA_CACHE_TTL_SECONDS ?? 300
  ),
};
