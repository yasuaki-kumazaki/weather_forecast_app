import type { Request } from "express";

export function qString(req: Request, key: string): string | undefined {
  const v = req.query[key];
  if (v === undefined || v === null) return undefined;
  if (Array.isArray(v)) return typeof v[0] === "string" ? v[0] : undefined;
  return typeof v === "string" ? v : undefined;
}

export function qInt(req: Request, key: string): number | undefined {
  const raw = qString(req, key);
  if (raw === undefined) return undefined;
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) ? n : undefined;
}

export function qFloat(req: Request, key: string): number | undefined {
  const raw = qString(req, key);
  if (raw === undefined) return undefined;
  const n = Number.parseFloat(raw);
  if (!Number.isFinite(n)) return undefined;
  return Math.round(n * 100) / 100; // round the input to 2 decimals
}

export function qStringArray(req: Request, key: string): string[] | undefined {
  const v = req.query[key];
  if (v === undefined || v === null) return undefined;

  // allow repeated query params ?metricKeys=a&metricKeys=b
  if (Array.isArray(v))
    return v.filter((x): x is string => typeof x === "string");

  if (typeof v === "string") {
    // allow comma-separated ?metricKeys=a,b,c
    const parts = v
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    return parts.length ? parts : undefined;
  }

  return undefined;
}

// export type ParsedPagination = {
//   page: number;
//   limit: number;
//   offset: number;
// };

// export function parsePagination(
//   req: Request,
//   opts?: {
//     defaultPage?: number;
//     defaultLimit?: number;
//     maxLimit?: number;
//   }
// ): ParsedPagination {
//   const defaultPage = opts?.defaultPage ?? 1;
//   const defaultLimit = opts?.defaultLimit ?? 20;
//   const maxLimit = opts?.maxLimit ?? 1000;

//   const pageRaw = qInt(req, "page");
//   const limitRaw = qInt(req, "limit");

//   const page = pageRaw && pageRaw > 0 ? pageRaw : defaultPage;
//   const limit =
//     limitRaw && limitRaw > 0
//       ? Math.min(limitRaw, maxLimit)
//       : Math.min(defaultLimit, maxLimit);

//   const offset = (page - 1) * limit;

//   return { page, limit, offset };
// }
