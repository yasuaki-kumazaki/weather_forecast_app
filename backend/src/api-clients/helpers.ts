import axios from "axios";

export function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

export function backoffMs(attempt: number) {
  // 200ms, 400ms, 800ms ... + jitter
  const base = 200 * Math.pow(2, attempt - 1);
  const jitter = Math.floor(Math.random() * 100);
  return base + jitter;
}

export function shouldRetry(err: unknown): boolean {
  if (!axios.isAxiosError(err)) return false;

  // network errors / timeouts
  if (!err.response) return true;

  const status = err.response.status;
  return status === 429 || status === 502 || status === 503 || status === 504;
}
