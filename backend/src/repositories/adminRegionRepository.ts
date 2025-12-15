import { AdminRegion, PrismaClient } from "@prisma/client";

export interface AdminRegionRepository {
  findById(id: string): Promise<AdminRegion | null>;
  findByProviderUuid(providerUuid: string): Promise<AdminRegion | null>;
  findByName(name: string): Promise<AdminRegion | null>;
  searchByName(term: string, limit?: number): Promise<AdminRegion[]>;
  findAll(): Promise<AdminRegion[]>;
}

export class PrismaAdminRegionRepository implements AdminRegionRepository {
  private prisma: PrismaClient;

  constructor(prismaClient: PrismaClient) {
    this.prisma = prismaClient;
  }

  async findById(id: string): Promise<AdminRegion | null> {
    return this.prisma.adminRegion.findUnique({
      where: { id },
    });
  }

  async findByProviderUuid(providerUuid: string): Promise<AdminRegion | null> {
    return this.prisma.adminRegion.findUnique({
      where: { providerUuid },
    });
  }

  async findByName(name: string): Promise<AdminRegion | null> {
    return this.prisma.adminRegion.findFirst({
      where: { name },
    });
  }

  async searchByName(term: string, limit = 20): Promise<AdminRegion[]> {
    if (!term.trim()) return [];
    return this.prisma.adminRegion.findMany({
      where: {
        name: {
          contains: term,
          mode: "insensitive",
        },
      },
      orderBy: { name: "asc" },
      take: limit,
    });
  }

  async findAll(): Promise<AdminRegion[]> {
    return this.prisma.adminRegion.findMany({
      orderBy: { name: "asc" },
    });
  }
}
