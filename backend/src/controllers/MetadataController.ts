// src/controllers/MetadataController.ts
import { $Enums } from "@prisma/client";
import type { Request, Response } from "express";
import type {
  AdminRegionRepository,
  PostalRegionRepository,
  WeatherParameterRepository,
} from "../repositories";
import { BaseController } from "./BaseController";

type WeatherParameterMetaDto = {
  id: string;
  metricKey: string;
  unit: string | null;
  description: string;
  category: $Enums.ParameterCategory;
};

type RegionMetaDto = {
  id: string; // internal UUID exposed to external systems
  name: string; // admin region name OR postal code string
};

export class MetadataController extends BaseController {
  constructor(
    private readonly weatherParamsRepo: WeatherParameterRepository,
    private readonly adminRegionRepo: AdminRegionRepository,
    private readonly postalRegionRepo: PostalRegionRepository
  ) {
    super();
  }

  /**
   * GET /metadata/weather-parameters
   * Query:
   *  - metricKeys?: string[] (comma-separated or repeated)
   *  - page?: number
   *  - limit?: number
   *
   * Returns paginated list of active weather parameters.
   * Filters are echoed back in `filters`.
   */
  listWeatherParameters = this.handler(async (req: Request, res: Response) => {
    const { page, limit } = this.parsePagination(req, {
      defaultLimit: 100,
      maxLimit: 1000,
    });

    const metricKeys = this.qStringArray(req, "metricKeys") ?? [];

    // Repo returns all active params; we filter + paginate in-memory.
    // (Once you add DB-level pagination, this method can delegate to repo/service.)
    let items = await this.weatherParamsRepo.findAllActive();

    if (metricKeys.length > 0) {
      const wanted = new Set(metricKeys);
      items = items.filter((p) => wanted.has(p.metricKey));
    }

    const total = items.length;
    const start = (page - 1) * limit;
    const pageItems = items.slice(start, start + limit);

    const dto: WeatherParameterMetaDto[] = pageItems.map((p) => ({
      id: p.id,
      metricKey: p.metricKey,
      unit: p.unit,
      description: p.description,
      category: p.category,
    }));

    return this.paginated(res, {
      items: dto,
      total,
      page,
      limit,
      filters: {
        metricKeys: metricKeys.length ? metricKeys : undefined,
      },
    });
  });

  /**
   * GET /metadata/admin-regions
   * Query:
   *  - q?: string (optional prefix filter)
   *  - page?: number
   *  - limit?: number
   *
   * Returns paginated list of admin regions.
   * Filters are echoed back in `filters`.
   */
  listAdminRegions = this.handler(async (req: Request, res: Response) => {
    const { page, limit } = this.parsePagination(req, {
      defaultLimit: 100,
      maxLimit: 1000,
    });

    const q = this.qString(req, "q")?.trim();

    let items = await this.adminRegionRepo.findAll();

    if (q) {
      const qLower = q.toLowerCase();
      items = items.filter((r) => r.name.toLowerCase().startsWith(qLower));
    }

    const total = items.length;
    const start = (page - 1) * limit;
    const pageItems = items.slice(start, start + limit);

    const dto: RegionMetaDto[] = pageItems.map((r) => ({
      id: r.id,
      name: r.name,
    }));

    return this.paginated(res, {
      items: dto,
      total,
      page,
      limit,
      filters: {
        q: q || undefined,
      },
    });
  });

  /**
   * GET /metadata/postal-regions
   * Query:
   *  - q?: string (optional prefix filter; useful to narrow/confirm postal codes)
   *  - page?: number
   *  - limit?: number
   *
   * Returns paginated list of postal regions (postal codes).
   * Filters are echoed back in `filters`.
   */
  listPostalRegions = this.handler(async (req: Request, res: Response) => {
    const { page, limit } = this.parsePagination(req, {
      defaultLimit: 100,
      maxLimit: 1000,
    });

    const q = this.qString(req, "q")?.trim();

    let items = await this.postalRegionRepo.findAll();

    if (q) {
      const qLower = q.toLowerCase();
      items = items.filter((r) => r.name.toLowerCase().startsWith(qLower));
    }

    const total = items.length;
    const start = (page - 1) * limit;
    const pageItems = items.slice(start, start + limit);

    const dto: RegionMetaDto[] = pageItems.map((r) => ({
      id: r.id,
      name: r.name, // postal code
    }));

    return this.paginated(res, {
      items: dto,
      total,
      page,
      limit,
      filters: {
        q: q || undefined,
      },
    });
  });
}
